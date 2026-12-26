# Akanksha Rana, portfolio

## Run
    npm install
    npm run dev       # local development
    npm run build     # production files in dist/

Deploy `dist/` to Netlify, Vercel or GitHub Pages (Vercel/Netlify: build command `npm run build`, output `dist`).

## Edit
- All text and links: `src/data/content.js`
- GitHub profile: `profile.github`. Project links: `repo` and `demo` on each project. Buttons appear only when filled.
- Gallery photos: add to `public/photos/` and list in `photos`.
- Project screenshots: save as `public/projects/crm.jpg`, `finance.jpg`, `jobs.jpg`, `exam.jpg`.
- Resume and photos: `public/resume.pdf`, `public/profile.jpg`, `public/about.jpg`.
- Contact form: messages are emailed to you by FormSubmit (`profile.formEndpoint`).
  **One-time activation:** run the site, send a test message, then open the "Activate Form" email from FormSubmit (check Spam) and click the link.
- Internship certificate image: `public/certificate.jpg`.

The background video is original footage made by `scripts/make_video.py`.
