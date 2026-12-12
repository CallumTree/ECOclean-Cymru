# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three customer groups in Pembrokeshire, weighted equally:

- **Business and sites.** Offices, shops and pubs that need daily or weekly
  cleaning, often early, in the evening or at weekends, sometimes with a
  keyholder arrangement. Builders and developers who need welfare units
  cleaned on site, builder cleans and handover cleans.
- **Holiday lets.** Owners and agents who need turnovers timed around guest
  check-out and check-in.
- **Homes.** Homeowners, landlords and tenants who need regular weekly or
  fortnightly cleans, end of tenancy cleans, or deep and oven cleans.

Their job is the same: find a trustworthy local cleaner, get a quote, and
book with as little effort as possible, usually from a phone.

## Product Purpose

The marketing and enquiry website for ECOclean Cymru. It shows what is
cleaned, why to trust the business, and how to get a quote. Success is an
enquiry through the quote form, WhatsApp or a phone call. There is no online
booking and no published pricing.

## Positioning

- **Construction links.** Close ties to the local building trade, so site,
  welfare unit and handover standards are understood. A general domestic
  cleaner or a franchise cannot honestly claim this.
- **Eco-friendly products as standard.** Eco is the default; stronger
  products are used only when a job needs them.

## Operating Context

- Visitors are local and mostly on a phone. Enquiries arrive by WhatsApp or
  phone (07432 670535), email (leanne@ecocleancymru.com). The quote page prefills a WhatsApp message
  (or an email as a fallback) for the customer to send; nothing is submitted
  through the website.
- Area covered: Haverfordwest, Milford Haven, Pembroke, Tenby, Narberth and
  nearby.
- Holiday let work follows guest changeover times. Business cleaning often
  happens out of hours with keyholder access. Site work follows builders'
  schedules and handover dates.
- Cancellations need at least 24 hours' notice; later cancellations may incur
  a fee.

## Capabilities and Constraints

- Services offered: offices, shops and pubs; builders and site cleans;
  holiday let turnovers; end of tenancy; deep and oven cleans; regular home
  cleans.
- Not offered: mould treatment. Exterior work and add-on extras are not
  listed.
- Staffing: Leanne works solo today and plans to hire within a year. Until
  then nothing may imply staff. When the first hire happens, review every
  line that promises a single cleaner, including "Same cleaner every time"
  and "I do the cleaning myself, so the person you speak to is the person who
  turns up".
- No form backend. Customers add photos in the WhatsApp chat.
- Hosted on Cloudflare (Workers static assets). No tracking or advertising
  cookies and no analytics.
- English only. A Welsh-language version has not been decided.

## Brand Commitments

- Name: **ECOclean Cymru**, with "ECO" in capitals and "Cymru" kept. It is a
  trading name of ECC Cleaning Services Ltd.
- Legal wording, used as written: "ECOclean Cymru is a trading name of ECC
  Cleaning Services Ltd. Registered in England and Wales, company no.
  16987318. Registered office: 12 James Street, Neyland, Milford Haven, SA73
  1RP."
- Logo: `src/assets/logo-mark.png`.
- Voice: plain, calm and precise. The business should come across as an
  established commercial contractor, not a hobby or an agency.
- Trust line, as written by the owner: "Fully insured · DBS checked · Same
  cleaner every time".

## Evidence on Hand

- **Confirmed:** public liability insurance is in place. DBS checked. RAMS
  (risk assessments and method statements) available on request.
- **Not provided, so never state:** the insurance cover amount, any promise
  or guarantee with a time limit, and whether quotes are free.
- **Not held:** CSCS. Do not mention it, including "working towards" wording.
- **Real job photos:** oven before and after, a pub bar and a bathroom, in
  `src/assets/real-photos/`. No photo of Leanne has been supplied.
- **Stock photos:** the header and service-tile photos in `src/assets/stock/`
  are stock, not ECOclean jobs. Use them only as atmosphere; never caption or
  present them as real work, and replace them when real photos exist.
- **Google reviews:** 5.0 from 7 real Google reviews, shown on Home as
  plain text in `src/lib/reviews.ts` (first names only, wording exactly as
  posted). Update the rating, count and list together when reviews change.
  No Google widget or script, and no review or rating schema markup.
- **Missing:** case studies, client logos and accreditation badges. Never
  invent any of these, or any review.

## Product Principles

1. **Honest proof only.** Every claim must be one the business can back up
   today. Trust comes from real photos, verified checks and plain facts, not
   borrowed badges or invented reviews.
2. **Three customer groups, one company.** Business and sites, holiday lets
   and homes carry equal weight; none should feel like an afterthought.
3. **Shortest path to a quote.** A quote, a WhatsApp message or a call is one
   obvious step from anywhere, especially on a phone.
4. **Eco by default, never overstated.** Eco-friendly products are the
   starting point; the site never claims more than that.
