# IT Portfolio

## Preview

Open `index.html` in a browser. With VS Code, Live Server can provide automatic refreshes.

No package installation or build command is required.

## Edit content

The portfolio configuration is inside `index.html`, near the top of the file:

```js
const portfolio = {
  // Personal details
  // Skills
  // Projects
  // Experience
  // Certificates
  // Badges
  // Posts
  // Gallery
};
```

Update `name`, `shortName`, `initials`, `role`, `bio`, `photo`, `education`, `resume`, `email`, `github`, `linkedin`, and `credly` with your information.

Set `showGitHubActivity` to `true` to display the GitHub calendar. When visible, it fetches public contributions for the current and previous calendar years through the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) and uses the saved `activity` counts if the API is unavailable.

## Add an entry

Add project objects to `projects`, experience objects to `experience`, certificate objects to `certificates`, and post objects to `posts`.

Writing and Gallery appear when `posts` or `gallery` has content.

```js
{
  title: "Entry title",
  meta: "Organization · Date",
  description: "A short description.",
  url: "https://example.com"
},
```

## Add files

When replacing the résumé PDF, update the first-page image referenced by `resumePreview` too.

Store each certificate PDF, full-size WebP, and WebP thumbnail in `assets/certificates/cybersecurity/`, `assets/certificates/data-analyst/`, or `assets/certificates/programming/`. Add a `certificates` entry with its `title`, PDF `url`, full-size `image`, and `thumbnail` (up to 216 × 162 pixels). The folder in the PDF path determines the section. Use paths relative to `index.html`, including capitalization and spaces exactly as stored.

Store badge WebP images and thumbnails in `assets/badges/`. Add a `badges` entry with its `title`, `meta`, full-size `image`, `thumbnail` (up to 112 × 112 pixels), and credential `url` when available.
