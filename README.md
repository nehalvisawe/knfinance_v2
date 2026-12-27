# K&N Financial Services landing page (Next.js 15, Tailwind CSS v4, Mongoose)

    npm install
    cp .env.example .env.local   # set MONGODB_URI and NEXT_PUBLIC_WHATSAPP
    npm run dev

## Where to edit content
Everything the client supplies lives in `lib/site.ts`:
phone, email, address, social links, founder photo, hero photo, partner banks, credentials, registration numbers and reviews.
Images go in `public/` (`public/partners`, `public/credentials`, `public/images`).
Sections with no content (partners, reviews) are hidden on the live site and show a labelled placeholder in development.

## How enquiries are kept
- Every valid, consented enquiry is written to the `leads` collection before the form says "received".
- If saving fails, the browser keeps a copy for up to 24 hours and resends on the next visit or reconnect.
- `submissionId` stops resends creating duplicates. Suspected bots are saved with `suspectedSpam: true`.

## Before launch
- Add rate limiting to `POST /api/leads`.
- Add a privacy policy page and link it beside the consent checkbox and in the footer.
- Confirm the client can deliver what the CIBIL section promises.
- Add only verified partner banks with their official logos, and real certificates and reviews with permission.
