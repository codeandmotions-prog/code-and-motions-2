# Enquiry form setup (needed before the forms deliver anything)

The homepage form and the Contact page form now post to `/api/enquiry`.
Set at least one of these delivery options on the host (for example Railway), then redeploy. You can use more than one: each enquiry is sent to every channel that is set, and the visitor is told it worked if at least one of them took it.

| Variable | What it does |
| --- | --- |
| `DASHBOARD_INBOX_URL` and `DASHBOARD_INBOX_SECRET` | **Recommended.** Sends each enquiry to the AI Workspace admin's **Messages inbox**, so the team answers from the admin (the team also gets an alert email from the dashboard). URL: `https://app.codeandmotions.com/api/inbox/website`. The secret is one long random value (24 or more characters, e.g. `openssl rand -base64 32`) and must be **exactly the same** as `WEBSITE_INBOX_SECRET` on the dashboard. The request is sent from this server (never from the visitor's browser) and signed, so only this website can add to the inbox; a retry never makes a second conversation. |
| `ENQUIRY_WEBHOOK_URL` | POSTs each enquiry as JSON to this URL (Make, n8n, Zapier, Slack, Google Apps Script, a CRM). |
| `RESEND_API_KEY` | Sends each enquiry by email through Resend. |
| `ENQUIRY_TO_EMAIL` | Optional. Where the email goes. Default: codeandmotions@gmail.com. |
| `ENQUIRY_FROM_EMAIL` | Optional. Sender address. Needs a domain verified in Resend. Resend's test sender only delivers to the Resend account owner. |

If none of the options above is set, the form tells the visitor it is temporarily unavailable and shows the email address. It never pretends the message was sent.

## Visitor counter (version 7.8)

The website now counts visits with a small first-party counter and shows them in the AI Workspace admin under **Visitors**. It needs **no new setting**: it reuses `DASHBOARD_INBOX_URL` and `DASHBOARD_INBOX_SECRET` from above (the visitor address is worked out from the inbox address, e.g. `https://app.codeandmotions.com/api/inbox/visit`). If those two are not set, the counter does nothing and visitors never notice.

| Variable | What it does |
| --- | --- |
| `VISITOR_TRACKING` | Optional. Set to `off` to switch the counter off completely (the page still posts to the counter route, which answers and drops every report). |

What is recorded per page opened: a random code kept in the visitor's browser (localStorage, no cookies), the page path, the website they came from (name only), `utm_` campaign tags, a phone / tablet / computer class, and a country. The country comes from the host's own header when there is one (Cloudflare, Vercel, CloudFront, App Engine, Fastly), otherwise the dashboard looks the address up offline and then throws the address away. Visitors who send "Do Not Track" or "Global Privacy Control", crawlers and scripted browsers are not counted. Google Analytics stays as it was; its numbers will differ from the admin's because the two count differently.

To keep your own visits out of the numbers, open any page of the website once with `?notrack=1` at the end of the address (for example `https://codeandmotions.com/?notrack=1`) in each browser you use. `?notrack=0` turns counting back on in that browser.
