# Arbabians Cafe

A full-stack cafe website where customers browse the menu and order for delivery, and the owner manages everything from an admin panel.

**Live site:** https://arbabians-cafe-iota.vercel.app/

## Features

**Customers**

- Menu with category tabs and search
- Cart and delivery order form (cash on delivery or online payment)
- Feedback form with star rating
- Dark mode (remembers your choice)

**Admin**

- Login-protected panel
- Live orders with sound alert and status updates (new → preparing → out for delivery → delivered)
- Mark orders as paid, order history
- Add, edit, hide and show menu items, with photo upload
- View customer feedback

## Tech stack

Next.js, React, TypeScript, Tailwind CSS, Supabase (database, auth, storage), Vercel

## Run it locally

1. Clone the repo and run `npm install`
2. Create a `.env.local` file with your Supabase keys:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. Run `npm run dev` and open http://localhost:3000

## What I learned

Supabase was completely new to me, so the backend (database, auth, storage) was the hardest part. I designed and built the frontend myself and learned the backend step by step with AI as a guide. The biggest takeaway was how data flows from a customer's order form into the database and then live into the admin panel.
