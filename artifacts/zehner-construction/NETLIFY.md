# Netlify deployment and quote forms

## Public Netlify branding badge

`public/netlify-badge.css` hides only
`iframe#nl-badge-frame[title="Powered by Netlify"]`. The exact iframe ID and title
were inspected on the live site before adding the override. The shared HTML
template loads this stylesheet, and the build ensures every emitted HTML page
includes it, including standalone HTML pages added later.

This is a local visual override, not an official Netlify setting or a permanent
guarantee. Netlify can change its injected markup. Netlify's current documentation
describes an owner badge toggle; the live Free-tier script disables visitor
dismissal. This stylesheet does not change either account/plan settings or the
injected script. It does not target the private owner toolbar, other iframes,
analytics, forms, or contact buttons.

For manual deployment, upload the new built ZIP. The production site is not
updated merely by preparing that ZIP. Check the live pages after deployment.

Both visible quote forms submit to Netlify Forms under the single form name `contact`. No Replit backend, database, API key, or separate email provider is required for these forms on Netlify.

## Build

Use the existing managed website build, or run the website package's `build` command with its required `PORT` and `BASE_PATH` configuration. The completed static website is in `artifacts/zehner-construction/dist/public`. Deploy that directory's contents, not the source code. Its `index.html` must be at the deployment root.

The build prerenders all public pages: Home, Services, About, Contact, eight service detail pages, the Blog index, and every blog article (14 pages with the first article). Each has its own HTML file with content, one H1, and a matching canonical without requiring JavaScript. The build always generates `sitemap.xml` and advertises it in `robots.txt`. The confirmed production domain is `https://zehnerconstruction.ca`; `VITE_SITE_URL` can override it if the production domain changes. `_redirects` provides browser-history routing for other URLs without overriding the existing static files. A hidden HTML form in `index.html` lets Netlify discover every field before the JavaScript forms render.

## Set up in Netlify

1. Open the intended site in Netlify.
2. Under **Forms**, enable form detection **before** deploying this version.
3. Deploy the built static website.
4. Return to **Forms** and confirm that `contact` is listed.
5. Open **Forms → Submission notifications**, add an email notification, enter the desired recipient, and select `contact`.
6. Submit a test from the live homepage and another from the live Contact page. Confirm each appears under `contact` and the notification arrives. A browser success message does not prove that an email was delivered; check both.
7. If a submission is absent from verified submissions, also check Netlify's spam submissions.

The fields are `fullName`, `phone`, `email`, `service`, optional `message`, and the spam honeypot `website`. The hidden `form-name` field is always `contact`. AJAX submissions use URL-encoded data, not JSON.

## Preview and failures

Development previews do not have Netlify's form receiver. They show an explicit preview notice and do not pretend to submit or save an inquiry. On Netlify, the success state appears only after a successful HTTP response. Failed submissions preserve the visitor's entries for retry and show the phone contact option.

The old API route and database remain intact for historical data, but the website no longer calls them for quote submissions. Do not deploy the API server as part of the static Netlify website.

Official setup reference: https://docs.netlify.com/manage/forms/setup/
