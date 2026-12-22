# FoodsByRuthy

The restaurant's website, built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev
```

Address, hours and phone number are in `src/data/site.js`; dishes and prices are in `src/data/menu.js`.

## Booking and contact emails

Both forms post to `api/send.js`, a Vercel function that emails each submission through [Resend](https://resend.com).
Set these in the Vercel project under Settings > Environment Variables, then redeploy:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | An API key from Resend |
| `MAIL_TO` | The inbox that should receive bookings and messages |
| `MAIL_FROM` | Optional. A sender on a domain verified in Resend |

Without `MAIL_FROM`, Resend's test sender is used. It only delivers to the email address of the Resend account itself.

`npm run dev` doesn't run the function, so the forms show an error locally. Use a Vercel preview to test them.
