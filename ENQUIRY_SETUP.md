# Enquiry form setup (needed before the forms deliver anything)

The homepage form and the Contact page form now post to `/api/enquiry`.
Set at least one of these environment variables on the host (for example Railway), then redeploy:

| Variable | What it does |
| --- | --- |
| `ENQUIRY_WEBHOOK_URL` | POSTs each enquiry as JSON to this URL (Make, n8n, Zapier, Slack, Google Apps Script, a CRM). |
| `RESEND_API_KEY` | Sends each enquiry by email through Resend. |
| `ENQUIRY_TO_EMAIL` | Optional. Where the email goes. Default: codeandmotions@gmail.com. |
| `ENQUIRY_FROM_EMAIL` | Optional. Sender address. Needs a domain verified in Resend. Resend's test sender only delivers to the Resend account owner. |

If neither `ENQUIRY_WEBHOOK_URL` nor `RESEND_API_KEY` is set, the form tells the visitor it is temporarily unavailable and shows the email address. It never pretends the message was sent.
