File 8 - README.txt

PICK YOUR MAJOR - SETUP IN 5 MINUTES


FILES:
- index.html = Landing + Login (File 1)
- dashboard.html = Dashboard (File 2)
- test.html = 120 questions test (File 3)
- result.html = Share link (File 4)
- admin.html = Admin + Excel export (File 5)
- supabase.js = Supabase config (File 6)
- vercel.json = Vercel config (File 7)
- README.txt = This file (File 8)

STEP 1: CREATE SUPABASE (FREE)
1. Go to supabase.com > New Project
2. Go to SQL Editor > New Query, paste this:

create table results (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  module text not null,
  aptitude int not null,
  fit int not null,
  time_seconds int,
  created_at timestamp with time zone default now(),
  unique(user_id, module)
);

-- Allow anyone logged in to read/write their own + share link reads
alter table results enable row level security;
create policy "read own + public share" on results for select using (true);
create policy "insert own" on results for insert with check (auth.uid() = user_id);
create policy "update own" on results for update using (auth.uid() = user_id);

3. Go to Project Settings > API, copy URL + publishable key

STEP 2: EDIT 2 FILES
1. In supabase.js: replace YOUR_SUPABASE_URL + YOUR_SUPABASE_ANON_KEY (Done)
2. In admin.html: already done - ADMIN_EMAILS has 2 emails, don’t change

STEP 3: DEPLOY ON VERCEL (FREE)
1. Go to github.com > New Repo > Upload all 8 files
2. Go to vercel.com > Add New > Project > Import from GitHub
3. Deploy. You get a link like pickyourmajor.vercel.app

STEP 4: TEST
1. Open your Vercel link
2. Sign up with email, do 1 test, check dashboard
3. Share result link, check it opens without login
4. Login as admin, open /admin.html, check export

STEP 5: OPTIONAL - CUSTOM DOMAIN
In Vercel: Settings > Domains > Add pickyourmajor.app

SCORING:
Aptitude: 0-15 (15 questions)
Fit: 0-5 (5 questions, 0-4 each, scaled)
Total = Aptitude + Fit x 1.5
Verdicts:
- Aptitude >=12 + Fit >=4 = Strong Match
- Aptitude >=10 + Fit >=3 = Good Match
- Aptitude <10 + Fit >=4 = Growth Path
- Aptitude >=10 + Fit <3 = Burnout Warning
- Else = Avoid

Done. You now have a full working app.
