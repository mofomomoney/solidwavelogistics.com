SOLID WAVE LOGISTICS WEBSITE — how this folder works

The company website for solidwavelogistics.com (bought by the owner at Porkbun on 2026-10-19; it renews each
October). One page, no build step: index.html, assets/css/site.css and assets/js/site.js. It's kept here, outside
OneDrive, like the app (ProjectTrackerDesktop), with its history in git.

THE PAGES (2026-12-07: redesigned from the owner's three pictures of the home page, Our operation and Drive with us:
a white bar on top, navy and the logo's blue, one bold sans, Plus Jakarta Sans; before that, 2026-10-20, the owner's
brief: say what we do, with substance, before the software)
  index.html, top to bottom:
  - The top: "Contracted route coverage / Your routes. Our responsibility." over a navy fade into the dock photo,
    Partner with SolidWave and Drive with us.
  - What we do (#what-we-do): the three services in a band (contracted route coverage; fleet and driver solutions;
    daily operations management), then "Built for reliable last-mile delivery." in three steps.
  - Our operation (#operation): "Our operation. Our technology." beside SolidWave Tracker on a laptop (sample data),
    and Explore SolidWave Tracker (tracker.html).
  - Let's cover your routes (#contact): the business inquiry (name, company, email, phone, service region, route
    requirements).
  - The drivers' band: "Class A CDL drivers. We provide the truck." and Apply now (drive.html).
  - The bottom (every page): logo, links, the email, the year.
  tracker.html (Our operation): "Built in-house / Operational control. Built into every route." beside today's routes
    in SolidWave Tracker; then Every route covered, Vetted before day one, Equipment ready to roll, each beside a
    screen of the system; then "Reliable routes start with accountable operations." and Partner with SolidWave.
  drive.html (Drive with us): "Bring your CDL. We'll bring the truck." beside the driver photo; truck provided, local
    routes, consistent work; "A better way to drive." (day rate, up to six days a week, contracted recurring routes,
    Moffett training available); What you need beside the application (full name, phone, city or ZIP, years with a
    Class A, equipment); the path to the driver's seat (four steps); "Ready to get behind the wheel?".
  The screens of SolidWave Tracker on these pages are drawn in the page itself (.app in site.css), with made-up
    routes, people and trucks and a "Sample data" tag, at one size, and shrunk to fit by site.js. They use the app's
    own sections (Operations, Stores, Drivers, Fleet, Documents) and its words (Completed, Not marked, Checked in,
    On a route, Configuration), and nothing that would promise customers live tracking.
  The photos (assets/img/photo) are cut from the owner's three pictures (2026-12-07); sharper originals can replace
    them under the same names. tools/showcase.js, make-cards.js and the app pictures in assets/img/app belong to the
    old slideshow and card fan: they no longer write or appear on the pages.
  forms/background-check-authorization.pdf (2026-12-06, the owner's yes): RAS's background check authorization,
    blank except the carrier (SolidWave Concrete Solutions LLC), the RAS location and Driver. SolidWave Tracker's
    documents request links to it (Recruitment › Change the list or message › Link to the background check form).
  hiring.html (2026-12-06, the owner: "i cant have the website name link at the top being mofomomoney.github.io"): the
    online form an applicant opens from their personal link (solidwavelogistics.com/hiring?t=...): their details, a
    signature with a finger, photos of their documents, all sent straight into the company's SolidWave Tracker account.
    It's the app's own app/form.html, made here by tools/sync-hiring.js (with the app's Firebase settings, its Firebase
    code at assets/js/firebase.js and the logo from assets/img); run that again whenever the app's form page changes.
    Not linked from the site, kept out of search (robots.txt and the page's own noindex).
    (2026-12-07, the owner: "Give a 10 second timer when the driver finishes his forms and reroute to the driver page of our
    website. Make sure that timer is animated and visible") After a SolidWave applicant sends everything, the thank-you shows a
    ring that runs down for 10 seconds with the seconds in the middle, then always opens drive.html (no words or buttons
    under it: "I dont need any of this shit down here just send them no matter what"). Other companies' applicants don't get it. It lives in the app's app/form.html like the rest of the page.
  checkin.html (2026-12-06, the owner: "I want to text them a link where they can fill that out quickly during their shift"): each
    driver's own morning check-in (solidwavelogistics.com/checkin?t=...): their truck, its mileage with a photo of the dashboard, their
    routes and stops, and whether they need diesel, sent straight into SolidWave Tracker. Made from the app's app/checkin.html by the same
    tools/sync-hiring.js; not linked from the site, kept out of search.
  Both forms check every box and say what's wrong under it. There's no server behind the site, so sending one
  opens the visitor's own email with everything filled in, addressed to info@; if nothing opens, they can copy
  it. (Applications going straight into SolidWave Tracker is waiting on the owner.)

  privacy.html, terms.html and driver-texts.html (2026-12-16, for the drivers' text messages: the texting provider, Twilio, needs a
    privacy policy, the program's terms and proof of how drivers sign up before it approves the toll-free number): the privacy policy
    (the website, its forms, the hiring and check-in pages, and the driver texts), the Driver Texts terms (signing up with JOIN, what we
    send and how often, up to 10 a day, rates, safety, STOP and HELP), and the sign-up page (Text JOIN in a blue band with the program's
    words, how it works, the morning text, the words drivers can text). Linked in every page's bottom line (Privacy, Text message terms);
    the sign-up page isn't linked from the menus. THE TOLL-FREE NUMBER, (877) 447-1716 (bought 2026-12-16), is in terms.html and
    driver-texts.html, shown and in the sms: links; if it ever changes, change it in both. assets/img/driver-texts-signup.png is the
    sign-up picture the texting provider asks for (the page down through the Text JOIN band); tools/optin-shot.js takes it again. Keep the words the same as the texts the app sends
    (the sign-up and help texts) and true to what the app does.

WHAT SOLIDWAVE IS (so the words stay right; the owner's briefs, 2026-10-20)
  A last-mile delivery subcontractor: an outsourced fleet and driver operations partner for contracted routes: a business needs delivery
  routes covered, and SolidWave supplies and manages the vehicles and drivers to cover them. Not defined by any
  kind of truck or a fleet on hand (whatever equipment the routes need), and not a trucking company, rental
  business, broker or staffing agency. Drivers: Class A CDL only (the owner, 2026-10-20,
  over the brief's line that not every role needs one). Don't invent testimonials, years in business, fleet sizes, statistics, coverage areas or
  guarantees; Tracker is shown as how we run, without our payroll, costs or profit, and without promising
  customers tracking or GPS.

CHANGING THINGS
  - The phone number and email: CONTACT at the top of assets/js/site.js. Every button and link that shows them
    follows it.
  - The USDOT and MC numbers: the comment in the footer of index.html shows where they go.
  - The slideshow's words: the COPY list in tools/showcase.js, then run:  node tools/showcase.js
  - After changing assets/css/site.css or assets/js/site.js, run:  node tools/stamp.js  (puts a code from each file on
    every page's link to it, so browsers load the new one; app pictures get theirs from showcase.js and make-cards.js)
  - The slideshow's pictures: they're real pages of SolidWave Tracker with made-up people and numbers and no
    real store, company or rental-company names. tools/app-shots.js takes them from the app's test copy
    (ProjectTrackerDesktop\test\harness, served at 127.0.0.1:8761) and writes tools/slides.json (where each
    highlight goes) and puts the pictures in assets/img/app; then run tools/showcase.js. Run it with the
    Electron below while the test copy is being served.
  - The small icons and the picture shown when the link is shared (assets/img/og.png): tools/make-assets.js.

CHECKING (phones: 320, 375, 390 and 430 wide; tablet; computer)
  tools/check-site.js opens the site in a hidden window at a computer's, a tablet's and a phone's width and
  looks for errors, sideways scrolling, fonts, pictures, the slideshow moving, the application's messages and
  buttons too small to tap; it saves full-page pictures to tools/shots (not kept in git). tools/shot-at.js
  takes one screen at a section; tools/full-page.js takes the whole page in one piece (W=1440 or W=390). Both run with the Electron that ProjectTrackerDesktop already has:
    ..\ProjectTrackerDesktop\node_modules\electron\dist\electron.exe tools\check-site.js

DRIVER APPLICATIONS
  For now, sending one opens the driver's email app with the application filled in, addressed to the email in
  CONTACT. The plan (waiting on the owner's yes): applications go straight into SolidWave Tracker as Leads.

PUTTING IT ONLINE
  Hosted free on GitHub Pages: the public repository github.com/mofomomoney/solidwavelogistics.com (the owner's
  GitHub account, the same one the app's updates come from), published from its master branch with the owner's
  OK on 2026-10-19. A save pushed there goes live in a minute or two. The CNAME file tells GitHub the site's
  address; _config.yml keeps tools/ and this file off the website (they stay in the repository).
  The address is set at Porkbun by the owner. Porkbun's two starter records (the ones pointing at
  uixie.porkbun.com) come out, and these go in:
    A     @    185.199.108.153     A     @    185.199.109.153
    A     @    185.199.110.153     A     @    185.199.111.153
    CNAME www  mofomomoney.github.io
  Email: Porkbun's free email forwarding sends info@solidwavelogistics.com to the owner's inbox (set up at
  Porkbun; it adds its own mail records, which stay).
