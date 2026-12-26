# Portfolio of Kalagara Purna Venkata Sekhar

A React and Vite site. It has no server of its own. Supabase stores the resume.

## Run it locally

You need Node.js 20.19 or later.

```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run lint     # code checks
npm run build    # production build in dist/
npm run preview  # serve the production build at http://localhost:4173
```

## Update the content

Contact details, profile links and resume settings are all in **`src/config/site.js`**:

| Setting | What it controls |
| --- | --- |
| `contactEmail`, `contactPhone` | Contact section, email button and footer |
| `githubUrl`, `linkedinUrl`, `publicWellfoundUrl` | Profile cards, contact section and footer |
| `leetcodeUrl`, `codechefUrl`, `hackerrankUrl` | Coding profile cards |
| `showProjectShowcase` | `true` brings back the Featured Projects section |
| `resumeConfig` | Download name, size limit and address of the owner page |

Set a value to `null` to hide it. Missing contact details show a note in development only.

The text is in `src/data/`:

| File | Section |
| --- | --- |
| `profile.js` | Hero, About and Education |
| `focus.js` | What I Focus On, and the hero illustration labels |
| `approach.js` | How I Approach Problems |
| `skills.js` | Every skill and its level, from 1 to 5 |
| `journey.js` | My Development Journey |
| `experience.js`, `credentials.js` | Experience, certifications and achievements |
| `exploring.js`, `direction.js` | Currently Exploring, Where I'm Heading |
| `navigation.js`, `meta.js` | Header links, page titles and descriptions |
| `projects.js` | The two project pages |

### Skill levels

Change `level` in `skills.js`. Skills with `confirm: true` have no supporting code in the public repositories, so their level is a cautious guess. `npm run dev` marks them. Remove `confirm` once you have checked the level.

### Project pages

The project section is off, but nothing was deleted. `/projects/inginitron` and `/projects/agentic-study-buddy` still open by their address. Nothing links to them, and search engines are asked not to list them.

## Resume

The site looks for a resume in this order:

1. The version you published from the owner page (Supabase).
2. `public/resume/sekhar-resume.pdf`, if that file was there when the site was built.
3. Neither: the buttons say "Request Resume" and lead to the contact section.

Keep a copy of your resume in place 2 as a backup. It is what visitors get if Supabase cannot be reached when the page loads.

This matters on Supabase's free plan, which pauses projects that get little activity over a week. Supabase emails you before it does that, and you can restore the project from its dashboard.

### Set up uploads (once)

Menu names in Supabase may differ slightly.

1. Create a project at supabase.com.
2. Go to **Authentication > Users**, choose **Add user**, and create a user with your email, a strong password and **Auto Confirm User** on.
3. In **Authentication > Sign In / Providers**, turn off new sign-ups.
4. Open `supabase/setup.sql`. If you used another email, change `owner_email` near the end. Paste the whole file into the **SQL Editor** and run it.
5. Copy the **Project URL** and the **publishable** key from the project's API settings. Never use a secret or `service_role` key here.
6. In Vercel, go to **Settings > Environment Variables** and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. For local use, copy `.env.example` to `.env.local` and fill in both.
7. Redeploy. The values are read when the site is built.

### Publish a new resume

1. Open `/manage-resume` on your site and sign in.
2. Choose your PDF (up to 5 MB) and check the preview.
3. Choose **Upload**. The file is stored privately, and visitors still get the current resume.
4. Choose **Publish Resume**.
5. Wait for the message that a test download matched the new version.

To go back, choose **Use this older version** in the list on the same page.

### How it is protected

- Uploading and publishing are refused by database rules for everyone except your account. The page itself is not what protects it.
- The bucket is private. Visitors can read only the version that is published now.
- Versions cannot be overwritten or deleted from the site. To delete old ones, use Storage in the Supabase dashboard.
- Publishing changes one database row, so a failed upload cannot affect the public resume.
- A download link that someone already opened keeps working for up to 60 seconds after you publish a new version.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Vercel detects Vite and reads `vercel.json`. Keep the defaults and deploy.
4. Add the two Supabase variables from the Resume section above, then redeploy.
5. Open the live address. Check the contact links, the profile cards and the resume button.

## Environment variables

| Name | Needed for |
| --- | --- |
| `VITE_SUPABASE_URL` | Resume uploads |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Resume uploads |
| `SITE_URL` | Optional, only when you do not host on Vercel |

Anything that starts with `VITE_` is visible in the browser, so never put a secret in one.

On Vercel, the production domain is picked up automatically for the sitemap, canonical links and link previews. If you host somewhere else, or want to force a custom domain, set `SITE_URL`, for example `https://example.com`, before building. Without either one, `sitemap.xml` is skipped.

## Where the project facts come from

Both case studies were checked against the public repositories on 26 December 2026.

| Project | Branch | Commit |
| --- | --- | --- |
| INGINITRON | `release/production` | `87b568c` |
| Agentic Study Buddy | `main` | latest on that date |

To repeat the INGINITRON test run:

```bash
git clone -b release/production https://github.com/KalagaraSekhar/Inginitron.git
cd Inginitron
pip install -r requirements.txt
pytest -q        # 306 passed, 4 skipped
```

To run the last four tests, create a PostgreSQL database named `inginitron_migration_test`, run `alembic upgrade head` on it, and set `INGINITRON_TEST_DATABASE_URL` to its `postgresql+psycopg://` address. The result is then 310 passed.

When a project changes, update `projects.js`, including the test count and its date.
