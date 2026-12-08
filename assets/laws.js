// Laws that help (or shape) masjid community programs, shown on #/laws.
// Content checked December 2026. Plain-language summaries only, not legal advice.
//
// kind:  "protect" = shields your masjid or volunteers
//        "fund"    = money, credits or free help the law makes available
//        "rule"    = something you must do to stay on the right side of the law
// cats:  site categories it relates to ("masjid" = the masjid itself: building, safety, money)
// ideas: program ids from ideas.js it helps most
// Federal laws apply to every ZIP code. State laws are built in app.js from LAW_STATES below.

window.LAW_KINDS = {
  protect: "Protects you",
  fund: "Money & free help",
  rule: "Rule to follow",
};

window.LAWS = [
  {
    id: "food-donation",
    kind: "protect",
    title: "Food donation liability protection",
    law: "Bill Emerson Good Samaritan Food Donation Act, as expanded by the Food Donation Improvement Act of 2022",
    summary: "Businesses that donate food, and the masjid that hands it out, are protected from being sued over donated food given in good faith.",
    means: [
      "Covers food that looks wholesome and meets food safety rules, even if it's the wrong size, shape or grade.",
      "Your masjid can give food away free, or charge a small \"Good Samaritan\" price that only covers handling and distribution.",
      "Restaurants, grocers, caterers and farms can now donate straight to families, not only through a charity.",
      "Protection is lost only for gross negligence or intentional misconduct.",
    ],
    actions: [
      "When you ask a restaurant or grocer for surplus food, tell them about this law. Fear of being sued is the top reason businesses throw food away.",
      "Keep basic food safety: cold food cold, hot food hot, keep labels and allergen information.",
      "Keep a simple log of who donated what and when.",
    ],
    cats: ["food"],
    ideas: ["masjid-pantry", "community-iftar", "grocery-bulk-buying", "community-garden"],
    source: { label: "42 U.S.C. 1791 (Cornell LII)", url: "https://www.law.cornell.edu/uscode/text/42/1791" },
    more: { label: "Plain-language summary (ReFED)", url: "https://policyfinder.refed.org/federal-policy/federal-liability-protection" },
  },
  {
    id: "volunteer-protection",
    kind: "protect",
    title: "Volunteer liability protection",
    law: "Volunteer Protection Act of 1997",
    summary: "Volunteers at a nonprofit are generally not personally liable for accidental harm while doing their volunteer job.",
    means: [
      "Applies when the volunteer acts within their role and holds any license the task needs.",
      "Does not cover gross negligence, reckless or criminal acts, or being under the influence.",
      "Does not cover driving. Harm caused while operating a car or other vehicle that needs a license or insurance is excluded, so volunteer drivers rely on auto insurance.",
      "It protects the volunteer, not the masjid. The masjid can still be sued.",
    ],
    actions: [
      "Write a short role description for each volunteer job, so it's clear what is \"within their role\".",
      "Ask your insurer whether your policy covers volunteers and events, and add coverage if needed.",
      "For ride programs, confirm drivers carry their own auto insurance and ask about non-owned auto coverage for the masjid.",
    ],
    cats: ["masjid", "care", "sharing", "family", "jobs", "food", "money"],
    ideas: ["volunteer-rides", "repair-cafe", "tutoring", "childcare-coop", "youth-sports-night"],
    source: { label: "42 U.S.C. 14503 (Cornell LII)", url: "https://www.law.cornell.edu/uscode/text/42/14503" },
  },
  {
    id: "rluipa",
    kind: "protect",
    title: "Fair treatment in zoning and building permits",
    law: "Religious Land Use and Institutionalized Persons Act (RLUIPA), 2000",
    summary: "Cities and counties can't use zoning to unfairly block or burden your masjid, its expansion or its programs.",
    means: [
      "A land-use rule can't substantially burden religious exercise unless the government has a compelling reason and uses the least restrictive way.",
      "Religious assemblies must be treated at least as well as non-religious ones, like clubs or meeting halls.",
      "A town can't discriminate between faiths, or shut religious assemblies out of its whole area.",
      "The U.S. Department of Justice enforces it and has brought cases on behalf of mosques.",
    ],
    actions: [
      "If a permit for a new building, expansion, parking, a pantry or a school is denied or stalled, keep every letter, meeting note and the reasons given.",
      "Compare how the town treated similar non-religious buildings.",
      "Contact a lawyer, or report it to the Justice Department's Civil Rights Division.",
    ],
    cats: ["masjid"],
    ideas: [],
    source: { label: "DOJ: Religious land use (RLUIPA)", url: "https://www.justice.gov/crt/rluipa" },
  },
  {
    id: "church-arson",
    kind: "protect",
    title: "Federal protection for houses of worship",
    law: "Church Arson Prevention Act, 18 U.S.C. 247",
    summary: "Damaging a mosque because it is a place of worship, or using force or threats to stop people from worshipping, is a federal crime.",
    means: [
      "Covers vandalism, arson and threats aimed at religious property or worshippers.",
      "Federal hate crime laws can also apply.",
    ],
    actions: [
      "Report incidents to local police and to the FBI. Keep photos, messages and dates.",
      "Pair this with a security grant (see the Nonprofit Security Grant Program) to prevent incidents.",
    ],
    cats: ["masjid"],
    ideas: [],
    source: { label: "18 U.S.C. 247 (Cornell LII)", url: "https://www.law.cornell.edu/uscode/text/18/247" },
    more: { label: "Report to the FBI", url: "https://tips.fbi.gov/" },
  },
  {
    id: "nsgp",
    kind: "fund",
    title: "Security grants for houses of worship",
    law: "FEMA Nonprofit Security Grant Program (NSGP)",
    summary: "Federal grants pay for security upgrades at nonprofits at risk of attack, including mosques. FEMA made $300 million available for fiscal year 2026.",
    means: [
      "Can pay for cameras, lighting, door locks, fencing, alarm systems and security training.",
      "You apply through your state's emergency management or homeland security office, not FEMA directly.",
      "The application window usually opens in spring or summer and is short, so prepare early.",
    ],
    actions: [
      "Get a free vulnerability assessment from local police or your state's homeland security office. Most applications need one.",
      "Get a UEI number on SAM.gov (free) well before the deadline.",
      "Watch your state's NSGP page for the next window.",
    ],
    cats: ["masjid"],
    ideas: [],
    source: { label: "FEMA: Nonprofit Security Grant Program", url: "https://www.fema.gov/grants/preparedness/nonprofit-security" },
  },
  {
    id: "non-itemizer-deduction",
    kind: "fund",
    title: "New tax deduction for everyday donors",
    law: "Charitable deduction for non-itemizers (starts tax year 2026)",
    summary: "From tax year 2026, people who take the standard deduction can deduct up to $1,000 of cash gifts to charity, or $2,000 for married couples filing jointly.",
    means: [
      "Most of your jama'ah doesn't itemize, so most donors can now get a tax benefit for cash sadaqah.",
      "Only cash gifts count (cash, check, card, bank transfer), not donated goods.",
      "Gifts to donor-advised funds and supporting organizations don't count.",
    ],
    actions: [
      "Mention it in fundraising appeals and Ramadan campaigns.",
      "Send every donor a yearly giving statement with the masjid's name, dates and amounts so they can claim it.",
    ],
    cats: ["money", "masjid"],
    ideas: ["zakat-qard-hasan-fund", "free-tax-prep"],
    source: { label: "IRS announcement (Nov. 2026)", url: "https://irs.gov/newsroom/irs-reminder-permanent-charitable-contribution-deduction-begins-for-returns-filed-next-year-for-taxpayers-who-do-not-itemize" },
  },
  {
    id: "donor-receipts",
    kind: "rule",
    title: "Donation receipts",
    law: "Internal Revenue Code sections 170(f)(8) and 6115",
    summary: "Donors need a written receipt for any single gift of $250 or more, and events where donors get something back (like a fundraising dinner) need a disclosure.",
    means: [
      "For gifts of $250 or more, the receipt must state the amount and whether the donor got anything in return.",
      "If a donor pays more than $75 and receives goods or services (a dinner plate, auction item), tell them in writing how much is deductible.",
    ],
    actions: [
      "Use one receipt template for all programs and send receipts promptly.",
      "Print the deductible amount on fundraising dinner tickets.",
    ],
    cats: ["money", "masjid", "food"],
    ideas: ["zakat-qard-hasan-fund", "community-iftar"],
    source: { label: "IRS Publication 1771", url: "https://www.irs.gov/pub/irs-pdf/p1771.pdf" },
  },
  {
    id: "tax-guide-religious",
    kind: "rule",
    title: "Tax rules for religious organizations",
    law: "IRS Publication 1828, Tax Guide for Churches and Religious Organizations",
    summary: "Mosques are treated as tax-exempt without applying, but must follow rules on private benefit, business income and political campaigning.",
    means: [
      "A masjid is automatically tax-exempt under 501(c)(3); many still apply for an IRS letter because grant makers ask for one.",
      "Money must serve the community, not benefit board members or insiders.",
      "Regular sales unrelated to the masjid's purpose can owe tax on unrelated business income.",
      "Publication 1828 explains the limits on supporting or opposing candidates for office.",
    ],
    actions: [
      "Keep program money in a separate account or ledger, with two people counting cash.",
      "Ask whether you have an IRS determination letter. If not, consider applying before seeking grants.",
    ],
    cats: ["masjid", "money"],
    ideas: ["zakat-qard-hasan-fund"],
    source: { label: "IRS Publication 1828", url: "https://www.irs.gov/pub/irs-pdf/p1828.pdf" },
  },
  {
    id: "vita",
    kind: "fund",
    title: "Free tax prep sites with IRS support",
    law: "IRS Volunteer Income Tax Assistance (VITA) program",
    summary: "The IRS trains and certifies volunteers and provides free software so your masjid can file taxes for free for low- and moderate-income families.",
    means: [
      "Families keep the fees a paid preparer would charge and are more likely to claim credits like the EITC.",
      "Volunteers must pass free IRS certification tests.",
      "Most sites partner with an existing VITA coalition, which handles equipment and quality review.",
    ],
    actions: [
      "Contact your local VITA coalition in the fall, before tax season.",
      "Recruit volunteers to certify between November and January.",
    ],
    cats: ["money"],
    ideas: ["free-tax-prep", "benefits-navigation", "financial-literacy"],
    source: { label: "IRS: Tax volunteers", url: "https://www.irs.gov/individuals/irs-tax-volunteers" },
  },
  {
    id: "summer-meals",
    kind: "fund",
    title: "Federal money for kids' meals",
    law: "USDA Summer Food Service Program (SUN Meals) and Child and Adult Care Food Program",
    summary: "USDA reimburses free meals and snacks served to children 18 and under in low-income areas. Faith-based groups can run a site or be the sponsor.",
    means: [
      "Summer meals cover the school break; the at-risk afterschool program can fund snacks or suppers during the school year.",
      "Your state agency (usually education or agriculture) runs it and trains sponsors.",
      "Being a site under an existing sponsor is the easiest start: they handle paperwork and food.",
    ],
    actions: [
      "Ask your state agency for sponsors near you, or apply to be a sponsor in early spring.",
      "Pair meals with tutoring, youth sports night or a summer program.",
    ],
    cats: ["food", "family"],
    ideas: ["tutoring", "youth-sports-night", "masjid-pantry"],
    source: { label: "USDA: FAQs about sponsors", url: "https://www.fna.usda.gov/sfsp/faqs-about-sponsors" },
  },
  {
    id: "free-clinic-ftca",
    kind: "protect",
    title: "Malpractice coverage for volunteer clinicians",
    law: "Federal Tort Claims Act coverage for free clinics, 42 U.S.C. 233(o)",
    summary: "Volunteer doctors and nurses at an approved free clinic can be covered for malpractice by the federal government.",
    means: [
      "The clinic must be free to patients and apply to HRSA ahead of time; coverage is approved each year.",
      "Without it, volunteer clinicians need their own malpractice coverage. Many states also have their own volunteer clinician protections.",
    ],
    actions: [
      "If you plan a health fair or clinic day, partner with an existing free clinic that already has FTCA coverage.",
      "If you run your own clinic, apply to HRSA well before the clinic year starts.",
    ],
    cats: ["care"],
    ideas: [],
    source: { label: "HRSA: FTCA policies and guidance", url: "https://bphc.hrsa.gov/initiatives/ftca/policies-program-guidance" },
  },
];

// State data. Two-letter code -> name.
window.LAW_STATES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts",
  MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico",
  NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  PR: "Puerto Rico",
};

// States with a state Religious Freedom Restoration Act (statute or constitutional
// amendment), 30 as of 2025 (latest: Georgia and Wyoming, 2025). Source: Wikipedia
// "State Religious Freedom Restoration Acts", cross-checked with First Liberty and EWTN News.
window.LAW_RFRA = ["AL", "AZ", "AR", "CT", "FL", "GA", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "MS",
  "MO", "MT", "NE", "NM", "ND", "OK", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VA", "WV", "WY"];

// State earned income tax credits, tax year 2025, as a share of the federal EITC.
// Source: Tax Policy Center, "State EITC rates" (July 2026).
window.LAW_EITC = {
  CA: "47% of the federal credit, refundable",
  CO: "50% of the federal credit, refundable",
  CT: "40% of the federal credit, refundable",
  DE: "4.5% of the federal credit, refundable",
  DC: "100% of the federal credit, refundable",
  HI: "40% of the federal credit, refundable",
  IL: "20% of the federal credit, refundable",
  IN: "10% of the federal credit, refundable",
  IA: "15% of the federal credit, refundable",
  KS: "17% of the federal credit, refundable",
  LA: "5% of the federal credit, refundable",
  ME: "25% of the federal credit (50% without children), refundable",
  MD: "45% of the federal credit, refundable",
  MA: "40% of the federal credit, refundable",
  MI: "30% of the federal credit, refundable",
  MN: "4% of earned income, up to $369, refundable",
  MO: "20% of the federal credit, not refundable",
  MT: "10% of the federal credit (20% from 2026), refundable",
  NE: "10% of the federal credit, refundable",
  NJ: "40% of the federal credit, refundable",
  NM: "25% of the federal credit, refundable",
  NY: "30% of the federal credit, refundable",
  OH: "30% of the federal credit, not refundable",
  OK: "5% of the federal credit, refundable",
  OR: "9% to 12% of the federal credit (14% to 17% from 2026), refundable",
  PA: "10% of the federal credit, refundable",
  RI: "16% of the federal credit, refundable",
  SC: "125% of the federal credit, not refundable",
  UT: "20% of the federal credit, not refundable",
  VT: "38% of the federal credit, refundable",
  VA: "20% of the federal credit, refundable",
  WA: "$335 to $1,330 depending on children (Working Families Tax Credit), refundable",
  WI: "4% to 34% of the federal credit for families with children, refundable",
};

// First three digits of a ZIP code -> state, used when the online lookup isn't available.
// Ranges are inclusive. Military (AA/AE/AP) and territories other than PR are left out.
window.LAW_ZIP_RANGES = [
  [5, 5, "NY"], [6, 9, "PR"], [10, 27, "MA"], [28, 29, "RI"], [30, 38, "NH"], [39, 49, "ME"],
  [50, 54, "VT"], [55, 55, "MA"], [56, 59, "VT"], [60, 69, "CT"], [70, 89, "NJ"],
  [100, 149, "NY"], [150, 196, "PA"], [197, 199, "DE"], [200, 200, "DC"], [201, 201, "VA"],
  [202, 205, "DC"], [206, 219, "MD"], [220, 246, "VA"], [247, 268, "WV"], [270, 289, "NC"],
  [290, 299, "SC"], [300, 319, "GA"], [320, 339, "FL"], [341, 349, "FL"], [350, 369, "AL"],
  [370, 385, "TN"], [386, 397, "MS"], [398, 399, "GA"], [400, 427, "KY"], [430, 459, "OH"],
  [460, 479, "IN"], [480, 499, "MI"], [500, 528, "IA"], [530, 549, "WI"], [550, 567, "MN"],
  [569, 569, "DC"], [570, 577, "SD"], [580, 588, "ND"], [590, 599, "MT"], [600, 629, "IL"],
  [630, 658, "MO"], [660, 679, "KS"], [680, 693, "NE"], [700, 714, "LA"], [716, 729, "AR"],
  [730, 732, "OK"], [733, 733, "TX"], [734, 749, "OK"], [750, 799, "TX"], [800, 816, "CO"],
  [820, 831, "WY"], [832, 838, "ID"], [840, 847, "UT"], [850, 865, "AZ"], [870, 884, "NM"],
  [885, 885, "TX"], [889, 898, "NV"], [900, 961, "CA"], [967, 968, "HI"], [970, 979, "OR"],
  [980, 994, "WA"], [995, 999, "AK"],
];
