# Activities system — one-time setup (about 10 minutes)

The website code is ready. It needs a free **Supabase** database to store activities, photos and logins.
Do these steps once, on a computer.

---

## 1. Create the free database

1. Go to **https://supabase.com** → **Start your project** → sign in with your GitHub account.
2. Click **New project**:
   - **Name:** `rkmpc-activities`
   - **Database password:** click *Generate*, then **save it somewhere safe** (you will rarely need it).
   - **Region:** *South Asia (Mumbai)* — nearest to Chennai, so the site is faster.
   - Plan: **Free**.
3. Wait 1–2 minutes until the project is ready.

## 2. Create the tables and security rules

1. Left menu → **SQL Editor** → **New query**.
2. Open the file `setup/supabase-setup.sql` from the GitHub repo, copy **everything**, paste it into the editor.
3. Scroll to the bottom (section 7). Remove the `-- ` at the start of the three `insert … admin` lines and put **your** email and name:

   ```sql
   insert into public.staff (email, name, role) values
     ('your.email@example.com', 'Your Name', 'admin')
   on conflict (email) do update set role = excluded.role, name = excluded.name;
   ```
4. Click **Run**. You should see *Success. No rows returned*.

## 3. Create your login

1. Left menu → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter the **same email** as in step 2, a password, and tick **Auto Confirm User** → **Create user**.

## 4. Lock sign-ups and set the website address

1. **Authentication → Sign In / Providers**: turn **off** *Allow new users to sign up* → Save.
   (Only people you add can log in. Even if someone signs up, they see nothing unless they are on the staff list.)
2. **Authentication → URL Configuration**:
   - **Site URL:** `https://rkmpc-computer.vercel.app`
   - **Redirect URLs** → Add: `https://rkmpc-computer.vercel.app/**`
   This makes the *Forgot password?* email link open the website.

## 5. Connect the website

1. **Project Settings → API Keys** (or the **Connect** button at the top). Copy:
   - **Project URL** — looks like `https://abcdxyz.supabase.co`
   - **Publishable key** — starts with `sb_publishable_…`
2. Send both to Claude to connect them, **or** edit `assets/js/act-config.js` on GitHub yourself:

   ```js
   url: "https://abcdxyz.supabase.co",
   anonKey: "sb_publishable_…",
   ```
   These two are meant to be public. **Never** paste a *secret* key (`sb_secret_…`) or the database password anywhere on the website.

Vercel redeploys in about a minute. Open **https://rkmpc-computer.vercel.app/staff** and log in.

---

## Adding a staff member (coordinator)

1. In the website: **Staff area → 👥 Staff → Add a staff member** (name, email, role).
2. In Supabase: **Authentication → Users → Add user → Create new user** with the same email, a temporary password, **Auto Confirm User** ticked.
3. Give them the website link `…/staff` and the temporary password. They can change it from **Change password**.

| Role | Can do |
|---|---|
| **Coordinator** | Submit activities, edit their own until approved, download reports |
| **Admin** | Everything: approve / send back / publish / unpublish / edit / delete, manage staff |

## Free plan — what to know

- **Space:** 500 MB of data (lakhs of activities) and 1 GB of files. Photos are shrunk to about 150–300 KB each, so roughly 4,000–6,000 photos fit.
- **Pausing:** free projects pause after about a week with too little use. The repo has a small GitHub job
  (`.github/workflows/keep-activities-awake.yml`) that reads the public list every 3 days to keep it awake.
  GitHub stops scheduled jobs in repos with no commits for 60 days and sends you an email — just click *Enable* again.
  If it ever pauses anyway: open the Supabase dashboard → **Restore project**.
- **Backups:** the free plan has no automatic backups. At the end of each semester, download the **📊 Excel** report
  for the whole academic year and keep it in the department drive.
- Upgrading to Supabase Pro (paid) removes pausing and adds daily backups — only needed if the college wants it.

## Privacy rules built in

- The public website shows only **published** activities marked *show on website*.
- For prize winners, the public sees **name, class, event and prize only**. Roll number and phone are never sent to the public site.
- Documents (circulars, attendance, certificates) are in a **private** store — only logged-in staff can open them.
- Reports (PDF / Excel / PowerPoint) are available only after login.
