# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Donors and supporters**, mostly Nigerian and diaspora individuals, reading on a phone, deciding whether this small organisation is real and worth a gift. Primary job: understand the cause in seconds, trust it, give (confirmed by the owner: donating is the main action).
- **Partners and funders** (Sasakawa Health Foundation, RedAid Nigeria, Damien Foundation Belgium, prospective funders) checking governance, transparency, field reports and photos before or after a visit.
- **Volunteers** looking for a way to give time.
- **Members and their families** in the five state chapters, who should recognise themselves in the site.

## Product Purpose

Purple Hope Women Empowerment Initiative Nigeria (PHWEIN) is a non-profit, non-governmental, grassroots association of women, children and youth affected by Hansen's disease (leprosy) in Southern Nigeria, led by affected persons themselves. Founded 10 October 2018. The website exists to restore dignity in public view: explain that the disease is curable but stigma outlives it, show the work, prove it is real and accountable, and turn visitors into donors, volunteers and partners.

## Positioning

An organisation *of* the community, not *for* it: run by women affected by Hansen's disease, organised in weekly self-help and self-care circles across five state chapters, monitored quarterly by national leadership, and recognised through selection for the Sasakawa Leprosy Initiative Young Scholars Program.

## Operating Context

- Head office: 2/6 Godwin Omonua Street, Ire Akarie Estate, Isolo, Lagos State. Office hours Monday to Friday 09:00 to 17:00.
- Chapters: Lagos (HQ), Imo, Enugu, Abia, Ebonyi.
- Live site: https://purplehopenigeria.org (nginx host). A copy is deployed at purplehope.vercel.app from the GitHub repo `StaticMinus/purplehope`.
- Visitors arrive on Nigerian mobile networks: weight and data cost matter.

## Capabilities and Constraints

- 24 routes plus a news section with five field reports (`/latest`, `?story=` detail views), all content listed in `src/content/`.
- Contact and volunteer forms open the visitor's email app (mailto). No data is stored by the site.
- Donations: suggested naira amounts with a description of what each funds; bank transfer details are not yet published (the office shares them directly).
- Leadership names and portraits are not yet published: roles only.
- Downloads are "coming soon"; videos page has six titled slots awaiting footage, while three real field videos exist inside the news reports.
- Undecided: bank details, leadership directory, publication PDFs, a video library.

## Brand Commitments

- Name: Purple Hope Women Empowerment Initiative Nigeria; short form PHWEIN; tagline "...Restoring Hope"; headline idea "Restoring dignity".
- Logo: "The Dove of Hope", a white dove carrying an olive branch (colour and white versions in `public/brand/`).
- Colours confirmed by the owner: deep purple and warm gold, with the olive green of the dove's branch as a small accent.
- Voice: warm, plain, dignified, first person plural; British spelling ("organisation", "programme" in the Sasakawa material, "programs" elsewhere as published).
- The owner wants the polish and motion level of the XE Intel website (GSAP, ScrollTrigger, SplitText, Lenis; reduced-motion respected) and an award-standard, non-generic finish.

## Evidence on Hand

- 19 photographs and logos from the build (`public/img/`), 47 field photographs and 3 field videos from the live server's `/Images/` folder (`public/Images/`).
- Facts: 550 adult women members; 72 youth members ages 5 to 20; 5 state chapters; 3 partner organisations; over 30% of members run small businesses; youth unemployment among members down by over 45%; 5 Young Scholars selected (4 profiled by name, age, state and quote).
- Three anonymised testimonials (role only). Partner logos for RedAid Nigeria and Sasakawa Health Foundation; no logo file for Damien Foundation Belgium.
- Do not invent: names of leaders, donation totals, beneficiaries counts beyond the above, press, awards.

## Product Principles

1. Dignity first: people are shown as leaders and members, never as objects of pity.
2. Prove, don't plead: real photos, real reports, real structure and partners carry the case.
3. Give is always one step away, never pushy.
4. Light enough for a phone on a Nigerian mobile connection.

## Accessibility & Inclusion

WCAG 2.2 AA. Many members live with disability from late-treated Hansen's disease: large touch targets, readable type, full keyboard use, `prefers-reduced-motion` honoured.
