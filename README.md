# 🎭 DAV Core - Anonymous Confession Website

A modern, beautiful, and responsive confession website where people can share their thoughts anonymously, react to confessions, and reply to them in real-time. Built with Next.js, React, Supabase, and Tailwind CSS.

## ✨ Features

- 🎭 **Anonymous Confessions** - Share your thoughts without revealing your identity
- 💬 **Real-time Updates** - See new confessions and replies instantly
- 👍 **Smart Reactions** - React with emojis (👍, ❤️, 😂, 😮, 😢, 🔥)
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- ✨ **Beautiful UI** - Glassmorphism design inspired by iOS 26
- 🎬 **Smooth Animations** - Framer Motion and Animate.css
- 🔄 **Daily Reset** - Confessions reset each day to keep the database fresh
- 🌐 **Real-time Sync** - Live updates when others post confessions
- 🔒 **Anonymous** - No user accounts, no tracking, complete privacy

## 🚀 Tech Stack

- **Frontend**: Next.js 14+, React 18+, TypeScript
- **Styling**: Tailwind CSS, Bootstrap, Animate.css
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Database**: Supabase (PostgreSQL)
- **UI Components**: Lucide React Icons
- **Notifications**: React Hot Toast

## 📋 Setup Instructions

### 1. Clone or Setup the Project

```bash
cd c:\Users\Nitro\Desktop\confess
```

### 2. Install Dependencies

Dependencies are already installed. If needed, reinstall:

```bash
npm install
```

### 3. Configure Supabase

#### Create a Supabase Project:

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details and create it
4. Wait for the project to be provisioned

#### Get Your Credentials:

1. Go to Project Settings → API
2. Copy your **Project URL** and **Anon Key**

#### Create Environment Variables:

Edit `.env.local` and add:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

#### Create the Database Schema:

1. In Supabase, go to SQL Editor
2. Create a new query
3. Copy and paste the contents of `supabase/migrations/001_create_confessions_table.sql`
4. Execute the SQL

Or use the Supabase CLI:

```bash
supabase db push
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 How to Use

1. **Share a Confession**: Type your secret in the form and click "Send Anonymously"
2. **React**: Click emoji buttons to react to confessions
3. **Reply**: Click "Replies" and add your anonymous reply
4. **View Real-time Updates**: Confessions update automatically every 3 seconds

## 🎨 Features Explained

### Glassmorphism Design

The website uses a modern glassmorphism effect with:

- Semi-transparent backgrounds
- Backdrop blur effects
- Smooth gradient accents
- Responsive animations

### Daily Reset

- Each day at midnight, the database is cleared
- Only today's confessions are shown
- Prevents database overload
- Fresh start each day

### Real-time Updates

- Automatic polling every 3 seconds
- Instant reactions and replies
- Live online status indicator
- Offline support with caching

### Animations

- Smooth entry animations with Framer Motion
- Hover effects on interactive elements
- Pulsing glow on reactions
- Staggered animations for lists

## 🔐 Privacy & Security

- All confessions are completely anonymous
- No user accounts or authentication required
- No personal data is collected
- Messages are stored securely in Supabase
- RLS (Row Level Security) policies prevent unauthorized access

## 📦 Project Structure

```
confess/
├── app/
│   ├── api/
│   │   └── confessions/
│   │       ├── route.ts          # Main confession endpoints
│   │       ├── [id]/
│   │       │   ├── reactions/route.ts  # Reaction endpoints
│   │       │   └── replies/route.ts    # Reply endpoints
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── ConfessionCard.tsx        # Individual confession card
│   └── ConfessionForm.tsx        # Confession submission form
├── lib/
│   ├── supabase.ts              # Supabase client config
│   └── store.ts                 # Zustand state management
├── supabase/
│   └── migrations/
│       └── 001_create_confessions_table.sql  # Database schema
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── .env.local                    # Environment variables
```

## 🎯 Customization

### Change Colors

Edit the gradient colors in:

- `app/globals.css` - CSS variables and animations
- `components/ConfessionCard.tsx` - Gradient backgrounds
- `components/ConfessionForm.tsx` - Color scheme
- `tailwind.config.ts` - Tailwind theme (if added)

### Change Emojis

Edit `components/ConfessionCard.tsx`:

```javascript
export const emojis = ["👍", "❤️", "😂", "😮", "😢", "🔥"]; // Add/remove emojis
```

### Adjust Polling Rate

Edit `app/page.tsx`:

```javascript
const interval = setInterval(fetchConfessions, 3000); // Change 3000ms to desired interval
```

### Customize Content Length

Edit `components/ConfessionForm.tsx`:

```javascript
maxLength={500} // Change to desired limit
```

## 🐛 Troubleshooting

### Confessions not loading?

1. Check if Supabase credentials are correct in `.env.local`
2. Verify the database table exists
3. Check browser console for errors
4. Check Supabase logs

### Reactions not working?

1. Ensure Supabase RLS policies are correctly set
2. Check API error in browser network tab
3. Verify table structure

### Real-time updates not working?

- Check if polling interval is set correctly
- Check browser developer console for network errors
- Verify Supabase connection is active

## 📄 Database Schema

The `confessions` table has the following structure:

```sql
id              UUID PRIMARY KEY
content         TEXT
created_at      TIMESTAMP
date            DATE
reactions       JSONB (emoji counters)
replies         JSONB[] (array of reply objects)
ip_hash         VARCHAR
user_agent      VARCHAR
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Deploy to Other Platforms

The Next.js app can be deployed to:

- Netlify
- Railway
- Render
- AWS Amplify
- Google Cloud Run

Just ensure you set the environment variables.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Zustand](https://zustand-demo.vercel.app)

## 💡 Tips for Best Experience

1. **Use on Mobile**: The design is optimized for mobile devices
2. **Keep Confessions Short**: Concise confessions are more impactful
3. **Respectful Replies**: Keep replies kind and supportive
4. **Share Daily**: Come back each day for fresh confessions

## 🎓 Learning Resources

If you want to customize further, here's what each library does:

- **Next.js**: Server-side rendering, API routes, optimized performance
- **React**: Component-based UI
- **Framer Motion**: Smooth, physics-based animations
- **Zustand**: Lightweight state management
- **Supabase**: Backend-as-a-service with PostgreSQL
- **Tailwind CSS**: Utility-first CSS framework

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review the code comments
3. Check Supabase documentation
4. Check Next.js documentation

## 📝 Notes

- Confessions are stored with timestamp and date
- Only confessions from the current day are shown
- The database can be manually reset by deleting rows
- Consider adding rate limiting for production
- Add CAPTCHA for spam prevention in production

## 🎉 Enjoy!

DAV Core is ready to use. Start sharing your confessions anonymously!

Remember: **What happens in DAV Core, stays in DAV Core.** 🎭
