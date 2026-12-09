# Ubaydullo Xoshimjonov: portfolio

Live site: https://khanjan2004.github.io

Research, resume, teaching and YouTube courses, in one static site hosted on GitHub Pages.

## Edit the site without coding

All content is in one file: data/site.json.

1. Open data/site.json on GitHub and click the pencil icon.
2. Change the text between the quotation marks. Keep the commas, brackets and braces as they are.
3. Click "Commit changes". The site updates within about a minute.

## Where each part of the site comes from

| Section on the page | Key in data/site.json |
|---|---|
| Name, headline, location, intro | name, headline, location, intro |
| Email button | email |
| Research interests | interests |
| Languages | languages |
| Profile links (LinkedIn, ORCID and others) | links |
| Research cards | research |
| Experience | experience |
| Education | education |
| Skills | skills |
| Courses | courses |
| YouTube videos | youtube.videos |

## Add a research paper

Add an entry to "research" in data/site.json:

{
  "title": "Paper title",
  "subtitle": "Method or journal",
  "summary": "One or two sentences on the question and finding.",
  "meta": ["Sample size", "Period", "Software"],
  "status": "Preprint",
  "url": "https://..."
}

"status" and "url" are optional. Remove them if you don't need them.

## Add a YouTube video

Add an entry to "videos" inside "youtube" in data/site.json:

{ "title": "Video title", "url": "https://www.youtube.com/watch?v=VIDEO_ID" }

## Files

- index.html: page structure
- css/style.css: design. Colours are in the :root block at the top.
- js/main.js: reads data/site.json and fills the page
- data/site.json: all content
