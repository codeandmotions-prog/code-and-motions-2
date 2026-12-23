# AI Workspace page: what is still open before launch

The page is at `/ai-workspace`. Everything that still needs a decision from the business shows on the page as a
yellow `[MARKER]`. All of it is controlled from one file: `src/data/aiWorkspace.ts`.

While anything below is open, the page is **noindex** and **left out of the sitemap**. When every item is filled in
and confirmed, the page switches itself to "index, follow" and appears in `sitemap.xml`. Nothing else has to change.

## Facts to fill in (`facts` in the data file)
- Support hours and time zones for the 5-minute WhatsApp reply
- Launch date for early access
- Pakistani payment methods (bank transfer, Easypaisa, JazzCash, ...)
- Free trial, free tier or founding-member offer
- Where customer data is stored (region and host)

## Prices (`plans` in the data file)
- Price for Early access, Starter, Pro and Team
- Limits and inclusions for each plan

## Statements to confirm (`confirmations`)
- No credit card needed to join the waitlist, and joining is free
- Sign in with Google, and the Google password is not stored
- Drafts, audits and images are private to the account
- History and account can be deleted at any time
- Content is sent to AI providers only to produce results (check each provider's terms, including training use)
- Available online in the USA, UK, Europe, Australia and Pakistan with no legal or payment limits

## Decisions with no marker on the page (`launchChecks`)
- Product name: "Code & Motions AI Workspace" is a working name
- Every "At early access" line exists in the product (otherwise move it to "Coming next")
- Someone really answers WhatsApp within 5 minutes during the support hours (staffed and tested)
- Monthly cap on human help per plan, and who pays for the agent time
- Keep the current WhatsApp number (+61 494 113 866) or use a dedicated support line
- The homepage says "We reply within 24 hours, Monday to Saturday": make the two response times consistent
- Privacy policy and terms cover the workspace and its model providers
- Commercial-use terms of each image model (no usage-rights line is on the page yet)
- Re-check the Claude column of the comparison table on the publish date (last checked 23 December 2026)
- Approve the social preview image (`public/images/ai-workspace/og-ai-workspace.png`)

## Where the page is linked
- Footer: "AI Workspace" at the top of the AI Services column
- AI Services page: banner under the sub-services grid
- Not in the top menu and not on the homepage yet
