#!/usr/bin/env python3
"""Download the U.S. Code and California codes and write one JSON line per section.

Usage: python3 build.py <work_dir> <out.jsonl>

Sources (official, public domain):
  U.S. Code: Office of the Law Revision Counsel, https://uscode.house.gov/download/download.shtml
  California: Legislative Counsel bulk data, https://downloads.leginfo.legislature.ca.gov/

Each record: {url, title, path, text, jurisdiction, code}. Section text is cut to
MAX_CHARS so the search index stays small (the site links to the full official text).
"""
import csv, html, io, json, os, re, sys, urllib.request, zipfile

MAX_CHARS = int(os.environ.get("MAX_CHARS", "3000"))
UA = {"User-Agent": "charitypages-law-index/1.0 (static site build)"}
csv.field_size_limit(1 << 30)


def fetch(url, dest=None):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=600) as r:
        if dest is None:
            return r.read()
        with open(dest, "wb") as f:
            while True:
                chunk = r.read(1 << 20)
                if not chunk:
                    break
                f.write(chunk)
    return dest


def clean(text):
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def cut(text):
    if len(text) <= MAX_CHARS:
        return text
    return text[:MAX_CHARS].rsplit(" ", 1)[0] + " …"


# ---------------- U.S. Code ----------------

def text_of(el, drop_always, drop_top=()):
    parts = [el.text or ""]
    for ch in el:
        if isinstance(ch.tag, str) and ch.tag not in drop_always and ch.tag not in drop_top:
            parts.append(text_of(ch, drop_always))
        parts.append(ch.tail or "")
    return " ".join(parts)


def uscode(work, out, meta):
    from lxml import etree
    m = None
    for page_url in ("https://uscode.house.gov/download/download.shtml",
                     "https://uscode.house.gov/download/download.html"):
        try:
            page = fetch(page_url).decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001
            print("  ", page_url, "->", e, flush=True)
            continue
        m = re.search(r'href="([^"]*xml_uscAll@([^"]+)\.zip)"', page)
        print("  ", page_url, "->", "found" if m else "no zip link", flush=True)
        if m:
            break
    if not m:
        raise SystemExit("Couldn't find the all-titles XML zip on the U.S. Code download pages")
    href, release = m.group(1), m.group(2)
    if href.startswith("http"):
        url = href
    elif href.startswith("/"):
        url = "https://uscode.house.gov" + href
    else:
        url = "https://uscode.house.gov/download/" + href
    print("U.S. Code release point", release, url, flush=True)
    zpath = fetch(url, os.path.join(work, "usc.zip"))
    meta["uscode_release"] = "Public Law " + release
    ns = "{http://xml.house.gov/schemas/uslm/1.0}"
    skip_parents = {ns + "quotedContent", ns + "notes", ns + "note"}
    drop_always = {ns + "sourceCredit", ns + "notes", ns + "note"}
    drop_top = {ns + "num", ns + "heading"}
    count = 0
    with zipfile.ZipFile(zpath) as z:
        for name in sorted(n for n in z.namelist() if n.lower().endswith(".xml")):
            root = etree.parse(io.BytesIO(z.read(name))).getroot()
            title_num = (root.findtext(".//" + ns + "title/" + ns + "num") or "").strip()
            for sec in root.iter(ns + "section"):
                if any(a.tag in skip_parents for a in sec.iterancestors()):
                    continue
                if sec.get("status") in ("repealed", "transferred", "omitted", "renumbered", "reserved"):
                    continue
                ident = sec.get("identifier") or ""
                mm = re.match(r"/us/usc/t([^/]+)/s([^/]+)$", ident)
                if not mm:
                    continue
                t, s = mm.group(1), mm.group(2)
                heading = clean("".join(sec.findtext(ns + "heading") or ""))
                if not heading or heading.lower().startswith(("repealed", "transferred", "omitted")):
                    continue
                path = []
                for a in reversed(list(sec.iterancestors())):
                    if a.tag in (ns + "title", ns + "chapter", ns + "subchapter"):
                        h = clean(a.findtext(ns + "heading") or "")
                        n = clean(a.findtext(ns + "num") or "")
                        if h or n:
                            path.append((n.rstrip("—–-. ") + " — " + h).strip(" —"))
                text = clean(text_of(sec, drop_always, drop_top))
                out.write(json.dumps({
                    "url": "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title%s-section%s&num=0&edition=prelim" % (t, s),
                    "title": "%s U.S.C. § %s · %s" % (t, s, heading),
                    "path": " › ".join(path),
                    "text": cut(text),
                    "jurisdiction": "Federal",
                    "code": "U.S. Code Title " + t,
                }) + "\n")
                count += 1
            del root
            print(" ", name, count, flush=True)
    meta["uscode_sections"] = count


# ---------------- California ----------------

CA_CODES = {
    "BPC": "Business and Professions Code", "CIV": "Civil Code", "CCP": "Code of Civil Procedure",
    "COM": "Commercial Code", "CORP": "Corporations Code", "EDC": "Education Code", "ELEC": "Elections Code",
    "EVID": "Evidence Code", "FAM": "Family Code", "FIN": "Financial Code", "FGC": "Fish and Game Code",
    "FAC": "Food and Agricultural Code", "GOV": "Government Code", "HNC": "Harbors and Navigation Code",
    "HSC": "Health and Safety Code", "INS": "Insurance Code", "LAB": "Labor Code", "MVC": "Military and Veterans Code",
    "PEN": "Penal Code", "PROB": "Probate Code", "PCC": "Public Contract Code", "PRC": "Public Resources Code",
    "PUC": "Public Utilities Code", "RTC": "Revenue and Taxation Code", "SHC": "Streets and Highways Code",
    "UIC": "Unemployment Insurance Code", "VEH": "Vehicle Code", "WAT": "Water Code",
    "WIC": "Welfare and Institutions Code", "CONS": "California Constitution",
}

# Column order from the Legislative Counsel's capublic schema; replaced by the
# order in the zip's .sql files when those can be read.
DEFAULT_COLS = {
    "law_section_tbl": ["id", "law_code", "section_num", "op_statues", "op_chapter", "op_section",
                        "effective_date", "law_section_version_id", "division", "title", "part", "chapter",
                        "article", "history", "content_xml", "active_flg", "trans_uid", "trans_update"],
}


def sql_columns(z, table):
    for name in z.namelist():
        if not name.lower().endswith(".sql"):
            continue
        sql = z.read(name).decode("latin-1")
        m = re.search(r"CREATE TABLE\s+`?%s`?\s*\((.*?)\)\s*(ENGINE|;)" % table, sql, re.I | re.S)
        if m:
            cols = re.findall(r"^\s*`?(\w+)`?\s+\w+", m.group(1), re.M)
            cols = [c for c in cols if c.upper() not in ("PRIMARY", "KEY", "UNIQUE", "INDEX", "CONSTRAINT")]
            if cols:
                return [c.lower() for c in cols]
    return DEFAULT_COLS.get(table)


def dat_rows(z, member, cols):
    with z.open(member) as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding="utf-8", errors="replace", newline=""),
                            delimiter="\t", quotechar="`")
        for row in reader:
            if len(row) < len(cols):
                continue
            yield dict(zip(cols, [None if v == "NULL" else v for v in row]))


def find_member(z, base):
    for n in z.namelist():
        if os.path.basename(n).upper() == base.upper():
            return n
    return None


def california(work, out, meta):
    index = fetch("https://downloads.leginfo.legislature.ca.gov/").decode("utf-8", "replace")
    years = sorted(set(re.findall(r"pubinfo_(\d{4})\.zip", index)))
    candidates = ["pubinfo_%s.zip" % y for y in reversed(years)][:1] + \
                 ["pubinfo_daily_%s.zip" % d for d in ("Sun", "Sat", "Fri", "Thu", "Wed", "Tue", "Mon")]
    z = None
    for cand in candidates:
        if cand not in index:
            continue
        print("California: trying", cand, flush=True)
        path = fetch("https://downloads.leginfo.legislature.ca.gov/" + cand, os.path.join(work, "ca.zip"))
        zz = zipfile.ZipFile(path)
        if find_member(zz, "LAW_SECTION_TBL.dat"):
            z = zz
            meta["california_source"] = cand
            break
        print("  no LAW_SECTION_TBL.dat in", cand, flush=True)
        zz.close()
    if z is None:
        raise SystemExit("No California download had the law section table")

    cols = sql_columns(z, "law_section_tbl")
    print("law_section_tbl columns:", cols, flush=True)
    toc_cols = sql_columns(z, "law_toc_tbl")
    headings = {}
    toc_member = find_member(z, "LAW_TOC_TBL.dat")
    if toc_cols and toc_member:
        print("law_toc_tbl columns:", toc_cols, flush=True)
        for r in dat_rows(z, toc_member, toc_cols):
            if r.get("active_flg", "Y") != "Y":
                continue
            key = tuple((r.get(k) or "") for k in ("law_code", "division", "title", "part", "chapter", "article"))
            if r.get("heading"):
                headings[key] = clean(re.sub(r"<[^>]+>", " ", r["heading"]))

    def heading_for(r):
        levels = ["division", "title", "part", "chapter", "article"]
        vals = [(r.get(k) or "") for k in levels]
        out_path = []
        for i in range(len(levels)):
            if not vals[i]:
                continue
            key = (r.get("law_code") or "",) + tuple(vals[: i + 1]) + ("",) * (len(levels) - i - 1)
            h = headings.get(key)
            if h:
                out_path.append(h)
        return out_path

    member = find_member(z, "LAW_SECTION_TBL.dat")
    folder = os.path.dirname(member)
    count = 0
    for r in dat_rows(z, member, cols):
        if (r.get("active_flg") or "Y") != "Y":
            continue
        code, num = r.get("law_code") or "", (r.get("section_num") or "").rstrip(".")
        if not code or not num:
            continue
        content = r.get("content_xml") or ""
        if content.lower().endswith(".lob"):
            lob = find_member(z, os.path.basename(content)) if not folder else (folder + "/" + os.path.basename(content))
            try:
                content = z.read(lob).decode("utf-8", "replace")
            except KeyError:
                content = ""
        text = clean(re.sub(r"<[^>]+>", " ", content))
        if not text or text.lower().startswith("(repealed"):
            continue
        path = heading_for(r)
        code_name = CA_CODES.get(code, code)
        out.write(json.dumps({
            "url": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=%s&sectionNum=%s" % (code, num),
            "title": "Cal. %s § %s%s" % (code_name, num, (" · " + path[-1]) if path else ""),
            "path": " › ".join([code_name] + path[:-1]),
            "text": cut(text),
            "jurisdiction": "California",
            "code": code_name,
        }) + "\n")
        count += 1
        if count % 20000 == 0:
            print("  California sections:", count, flush=True)
    meta["california_sections"] = count


def main():
    work, out_path = sys.argv[1], sys.argv[2]
    os.makedirs(work, exist_ok=True)
    meta = {}
    failures = []
    with open(out_path, "w") as out:
        # Each source is independent, so one site being down doesn't block the other.
        for name, fn, skip in (("U.S. Code", uscode, "SKIP_US"), ("California", california, "SKIP_CA")):
            if os.environ.get(skip) == "1":
                continue
            try:
                fn(work, out, meta)
            except BaseException as e:  # noqa: BLE001
                import traceback
                traceback.print_exc()
                failures.append(name)
                meta[name + " error"] = str(e)[:300]
    with open(out_path + ".meta.json", "w") as f:
        json.dump(meta, f, indent=2)
    print(json.dumps(meta), flush=True)
    if len(failures) == 2:
        raise SystemExit("Both sources failed")


if __name__ == "__main__":
    main()
