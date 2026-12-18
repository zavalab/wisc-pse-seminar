# Wisc-PSE Seminar Series website

Source for the Wisc-PSE Seminar Series site. GitHub Pages builds it with Jekyll
automatically: edit a file on github.com, click **Commit changes**, and the site
updates in about a minute. You do not need to install anything.

## Common tasks

### Fill in a confirmed speaker
Each seminar date already has a file in [`_talks/`](_talks/), named by date
(for example `_talks/2027-01-29.md`). Open it, click the pencil icon, and fill in:

```yaml
speaker: Jane Doe
affiliation: Purdue University
title: Talk title
speaker_type: External   # External | UW
mode: Via Zoom           # In person | Via Zoom
photo: jane-doe.jpg      # optional, see below
```

Then replace the comment lines below the `---` with the abstract, and put the bio
under `## Bio`. Leave `speaker: ""` empty while a date is still TBA; the site shows
"Speaker to be announced".

### Add a speaker photo
Upload a square-ish image (about 400×400 px, `.jpg`) to [`images/speakers/`](images/speakers/)
with **Add file → Upload files**, then put its file name in the talk's `photo:` field.
Without a photo, the speaker's initials are shown.

### After a talk
Add the Box link to `slides:` if the speaker agreed to share slides. Past talks are
labeled automatically.

### Add a new date or a new semester
Copy [`templates/talk-template.md`](templates/talk-template.md) into `_talks/`, name it
`YYYY-MM-DD.md`, and set `date:` and `semester:` (for example `Fall 2027`). To make a
new semester the one shown on the home page, change `current_semester:` in `_config.yml`.

Tutorials use the same file with `type: Tutorial`.

### Change links, room or contact
Everything is in [`_config.yml`](_config.yml): `mailing_list_url`, `box_url`,
`contact_email`, `zoom_url`, `room`, `when`, `when_other`.

### Change faculty or organizers
Edit [`_data/people.yml`](_data/people.yml).

### Edit page text
- Home page intro: `index.html` (the paragraphs near the top)
- About page: `about.md` (plain Markdown)

## Good to know
- The Zoom link is set once as `zoom_url` in `_config.yml` and shown on every talk. To use a different link for one talk, add `zoom: https://...` to that talk's file.
- Upcoming/past labels and the "Next seminar" box are also checked in the visitor's
  browser, so they stay correct even if nobody commits for a few weeks.
- `calendar.ics` is generated from the talk files; people can import or subscribe to it.
- Site address: set `url` (and `baseurl`, if the repo is not named `<org>.github.io`)
  in `_config.yml`.

## Preview on your own computer (optional)
Requires Ruby. Run `bundle install` once, then `bundle exec jekyll serve` and open
http://localhost:4000.

## Where the site lives
The repo is `zavalab/wisc-pse-seminar`, a public repo in the Zavalab GitHub organization, so it
does not depend on any one person's account. GitHub Pages serves it at
https://zavalab.github.io/wisc-pse-seminar/ (repo **Settings → Pages**: *Deploy from a branch*,
`main`, `/ (root)`). To get edit access, ask a Zavalab organization owner to add you to the repo.

Until launch the site is hidden from search engines (`noindex: true` in `_config.yml`).
At launch, set `noindex: false`. If the repo is ever renamed or moved, update `url` and `baseurl`
in `_config.yml` to match.
