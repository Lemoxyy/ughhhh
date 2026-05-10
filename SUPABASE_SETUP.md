# Supabase Configuration Guide for DAV Core

## Database Schema

The application uses a single table: `confessions`

### Table Structure

```sql
confessions
├── id (UUID) - Primary key
├── content (TEXT) - The confession message
├── created_at (TIMESTAMP) - When the confession was created
├── date (DATE) - The date it was created (for daily filtering)
├── reactions (JSONB) - Object with emoji counts {emoji: count}
├── replies (JSONB[]) - Array of reply objects
├── ip_hash (VARCHAR) - Hashed IP address (optional, for analytics)
└── user_agent (VARCHAR) - Browser info (optional, for analytics)
```

## SQL Setup Instructions

### Option 1: Using Supabase Web UI (Easiest)

1. Log in to your Supabase project
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the entire SQL from `supabase/migrations/001_create_confessions_table.sql`
5. Paste it into the editor
6. Click **RUN** button
7. You should see: "Success - rows (0)"

### Option 2: Using Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Initialize Supabase in your project
supabase init

# Link to your project
supabase link --project-ref your_project_ref

# Push migrations
supabase db push
```

## Database Policies (Security)

The SQL automatically creates Row Level Security (RLS) policies:

1. **SELECT Policy**: Anyone can read today's confessions
   - Condition: `date = CURRENT_DATE`

2. **INSERT Policy**: Anyone can create new confessions
   - Condition: `date = CURRENT_DATE`

3. **UPDATE Policy**: Anyone can update reactions and replies
   - Condition: `date = CURRENT_DATE`

These policies ensure:

- ✅ Only today's confessions are visible
- ✅ Only today's confessions can be modified
- ✅ No authentication is required
- ✅ Complete anonymity is maintained

## Daily Reset

The system automatically shows only confessions from `CURRENT_DATE`. This means:

- Each day at midnight, old confessions disappear
- The database stays lean and fast
- Users always see fresh content

### To manually reset (delete old confessions):

```sql
DELETE FROM confessions WHERE date < CURRENT_DATE;
```

### To see confessions from a specific date:

```sql
SELECT * FROM confessions WHERE date = '2026-05-09' ORDER BY created_at DESC;
```

## Monitoring & Optimization

### Check Database Size

```sql
SELECT
  pg_size_pretty(pg_total_relation_size('confessions')) as size;
```

### View Confession Count

```sql
SELECT COUNT(*) FROM confessions WHERE date = CURRENT_DATE;
```

### Check for Duplicate/Spam

```sql
SELECT
  ip_hash,
  COUNT(*) as count,
  ARRAY_AGG(content) as messages
FROM confessions
WHERE date = CURRENT_DATE
GROUP BY ip_hash
HAVING COUNT(*) > 5
ORDER BY count DESC;
```

## Advanced Configuration

### Add Rate Limiting (PostgreSQL function)

```sql
CREATE OR REPLACE FUNCTION check_rate_limit(p_ip_hash VARCHAR)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    SELECT COUNT(*) < 10
    FROM confessions
    WHERE ip_hash = p_ip_hash
    AND date = CURRENT_DATE
    AND created_at > NOW() - INTERVAL '1 hour'
  );
END;
$$ LANGUAGE plpgsql;
```

### Add Profanity Filter (Next.js API)

Implement on the server-side in `app/api/confessions/route.ts` using a library like `bad-words`.

### Add Spam Detection

Monitor for:

- Multiple confessions from same IP within short time
- Very long or repeated messages
- Known spam patterns

## Supabase Settings

### Storage (for future images)

Go to **Storage** to enable file uploads if you want to add image support.

### Authentication (optional)

Currently not used (anonymous access). If you want to add optional accounts later:

1. Go to **Authentication** → **Providers**
2. Enable the providers you want (Google, GitHub, etc.)
3. Configure OAuth credentials

### API Rate Limiting

Go to **Project Settings** → **API** to configure rate limits.

### Backups

Supabase automatically backs up daily. Check **Project Settings** → **Backups**.

## Troubleshooting

### Issue: Table doesn't exist

**Solution**: Run the SQL migration again. Make sure no errors appeared.

### Issue: RLS policies blocking inserts

**Solution**: Ensure the date in the SQL matches `CURRENT_DATE`. Check Supabase project time zone.

### Issue: Confessions not appearing

**Solution**:

1. Check that confessions are being inserted (check the table in Supabase)
2. Verify `.env.local` has correct credentials
3. Check browser console for errors
4. Verify RLS policies are applied

### Issue: Very slow queries

**Solution**: The `idx_confessions_date` index should help. Check:

```sql
SELECT * FROM pg_stat_user_indexes WHERE relname = 'idx_confessions_date';
```

## Best Practices

✅ **Do:**

- Monitor database size regularly
- Set up backups
- Use RLS for security
- Test with dummy data
- Keep confessions under 500 characters
- Implement CAPTCHA for production

❌ **Don't:**

- Store personally identifiable information
- Keep old confessions forever
- Disable RLS
- Expose the API key in frontend code
- Allow unlimited message length

## Production Considerations

For a production deployment:

1. **Add Rate Limiting**: Prevent spam/abuse

   ```javascript
   // Add to API route
   const rateLimitKey = `${ip}:${timestamp}`;
   ```

2. **Add CAPTCHA**: Use reCAPTCHA v3

   ```javascript
   const token = await window.grecaptcha.executeAsync();
   ```

3. **Monitor Performance**: Set up Supabase alerts

4. **Enable Backups**: Automatic daily backups in Supabase

5. **Add Moderation**: Implement content filtering

6. **Anonymize IPs**: Hash IP addresses before storing

7. **Implement Caching**: Add Redis for frequently accessed data

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)

## Support

For Supabase issues:

- Check [Supabase Status](https://status.supabase.com)
- Visit [Supabase Discord](https://discord.supabase.com)
- Check [GitHub Issues](https://github.com/supabase/supabase/issues)
