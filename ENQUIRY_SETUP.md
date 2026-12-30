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
