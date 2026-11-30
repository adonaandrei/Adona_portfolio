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
  // Posts
  // Gallery
};
```

Update `name`, `shortName`, `initials`, `role`, `bio`, `photo`, `education`, `resume`, `email`, `github`, and `linkedin` with your information.

## Add an entry

Add project objects to `projects`, experience objects to `experience`, certificate objects to `certificates`, and post objects to `posts`.

```js
{
  title: "Entry title",
  meta: "Organization · Date",
  description: "A short description.",
  url: "https://example.com"
},
```

## Add files

Store PDFs and images in `assets/`. Certificate files belong in `assets/certificates/`. Use paths relative to `index.html`, including capitalization and spaces exactly as stored.
