# 🚀 DAV Core - Quick Start Guide

## Step-by-Step Setup

### Step 1: Create a Supabase Account

1. Visit https://supabase.com
2. Click "Start your project"
3. Sign up with your email
4. Create a new project

### Step 2: Get Your API Credentials

1. Once your project is created, go to **Settings** → **API**
2. Copy the **Project URL** (looks like: `https://xxxxx.supabase.co`)
3. Copy the **anon public** key
4. Save these somewhere safe

### Step 3: Configure Environment Variables

1. Open `.env.local` in the project root
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Set Up the Database

1. In Supabase, go to the **SQL Editor**
2. Click the **New Query** button
3. Copy and paste the entire contents of `supabase/migrations/001_create_confessions_table.sql`
4. Click **RUN** or press **Ctrl+Enter**

You should see a success message! ✅

### Step 5: Start the Application

1. Open terminal in the project folder
2. Run: `npm run dev`
3. Open http://localhost:3000 in your browser
4. You should see the DAV Core interface!

## ✨ Your Website is Ready!

Once you see the application running:

- 📝 Type a confession and click "Send Anonymously"
- 👍 Add emoji reactions
- 💬 Click "Replies" to respond to confessions
- 🔄 Watch as it automatically updates with new confessions

## 🎨 Customization Ideas

### Change the Color Scheme

Edit `app/globals.css` and modify the gradient colors:

```css
from-pink-500 to-purple-500  /* Change these colors */
from-blue-500 to-cyan-500
```

### Change the Emojis

Edit `components/ConfessionCard.tsx`:

```javascript
export const emojis = ["👍", "❤️", "😂", "😮", "😢", "🔥"]; // Modify this array
```

### Adjust Update Frequency

Edit `app/page.tsx`:

```javascript
const interval = setInterval(fetchConfessions, 3000); // Change 3000 to milliseconds
```

### Change Max Confession Length

Edit `components/ConfessionForm.tsx`:

```javascript
maxLength={500} // Change to any number
```

## 🚀 Deploy to Vercel (Free!)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click Deploy

That's it! Your website will be live! 🎉

## 🔐 Features Included

✅ Anonymous confessions (no login needed)
✅ Real-time updates (every 3 seconds)
✅ Emoji reactions
✅ Anonymous replies
✅ Beautiful glassmorphism UI
✅ Smooth animations
✅ Fully responsive
✅ Daily reset (keeps database small)
✅ No personal data collection

## ❓ Need Help?

1. Check the browser console (F12) for errors
2. Check Supabase project logs
3. Ensure credentials are correct in `.env.local`
4. Try refreshing the page
5. Check the README.md for more details

## 🎭 What's Next?

- Share your confessions!
- Invite friends to use it
- Customize the design
- Deploy and go live
- Watch confessions flow in real-time

---

**Enjoy your new confession website! Remember: What happens in DAV Core, stays in DAV Core.** 🎭
