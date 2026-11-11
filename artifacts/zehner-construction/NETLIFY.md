# Netlify deployment and quote forms

Both visible quote forms submit to Netlify Forms under the single form name `contact`. No Replit backend, database, API key, or separate email provider is required for these forms on Netlify.

## Build

Use the existing managed website build, or run the website package's `build` command with its required `PORT` and `BASE_PATH` configuration. The completed static website is in `artifacts/zehner-construction/dist/public`. Deploy that directory's contents, not the source code. Its `index.html` must be at the deployment root.

The build retains the eight prerendered service pages. `_redirects` provides browser-history routing for the other pages. A hidden HTML form in `index.html` lets Netlify discover every field before the JavaScript forms render.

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
