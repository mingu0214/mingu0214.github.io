# Mingu Ji

Personal portfolio built with Astro, strict TypeScript, and custom CSS.

## Preview a change

Run these commands from the repository root. Use the Node version in `.nvmrc` (`nvm use` if you use nvm).

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Save your edits and the preview updates. Run `npm ci` again when the lockfile changes.

## Edit personal information

Open [profile.json](src/data/profile.json). Change the values in double quotes and preserve the keys and commas. The name appears in the header, footer, and page title. The identifier, greeting, headline, and introduction form the hero. The introduction also supplies the page description. Edit the paragraphs in `about` to update “Beyond the code.”.

## Update homepage sections

Each JSON list displays in file order. To add an entry, copy an existing object and edit its values. Move the whole object to reorder it, or remove it to delete it. Empty lists hide their entries. Background appears when experience or education is present. Contact appears when a contact destination or the résumé PDF is available.

| Section | Source | Editable fields |
| --- | --- | --- |
| Professional experience | [experience.json](src/data/experience.json) | Organization, role, period, and optional lines in the `details` array. Use `[]` for no extra lines. |
| Education | [education.json](src/data/education.json) | Institution, degree, period, and detail lines for emphasis, minor, or other confirmed information. |
| Technical capabilities | [capabilities.json](src/data/capabilities.json) | Group name in `area` and an ordered list of technologies in `items`. |
| Contact | [contact.json](src/data/contact.json) | A link label and its destination in `href`. Use a complete HTTPS address or a `mailto:` link. GitHub, LinkedIn, and email destinations also appear as icons in the hero. Use a descriptive label, such as “GitHub”, “LinkedIn”, or “Email Mingu”, for the accessible name. |

**Background marks.** Experience and education show small contextual icons by default. To use an approved logo, create `src/assets/organizations/`, place a PNG, WebP, or SVG there, and set the entry’s `logo` field to the filename. Leave it empty for the contextual icon. The organization name beside it provides the accessible text.

**Résumé and portrait.** Create `src/assets/profile/` and place your PDF at `src/assets/profile/resume.pdf` to enable the résumé links in navigation and Contact. Add a genuine photo at `src/assets/profile/portrait.webp` to enable the portrait beside the hero on tablet and desktop. The portrait uses a 3:4 crop, with the face best positioned in the upper half. Replace either file in place to update it. Run a fresh build after adding or removing a file.

## Edit selected work

Each folder in [src/content/projects](src/content/projects) represents one project. Open its `index.md` and edit the fields between the two `---` lines.

| Field | Use |
| --- | --- |
| `title` | The project name. |
| `context` | A short category or setting, such as a discipline and project type. |
| `description` | A concise summary for the homepage. |
| `order` | A whole number. Lower numbers appear first. |
| `image` | Optional. Set `src` to a local image path and `alt` to a short description of what it shows. |

**Add a project.** Copy the [text-led entry](src/content/projects/im200-sheet-mapper/index.md) into a new folder such as `src/content/projects/your-project/index.md`. Choose a short, hyphenated folder name, replace the field values, and give the entry an order. For example, an order of 15 fits between 10 and 20. The homepage picks it up automatically.

**Add or replace an image.** Put a screenshot or photo in the project's folder. Follow the indentation in the [CampusConnect entry](src/content/projects/campusconnect/index.md). Its `./events.png` path points to the file beside it. The homepage shows a wide crop from the top of the image. Preview it on a narrow screen as well as a wide one. Astro produces responsive WebP sizes during the build.

**Remove or reorder.** Remove a project's folder to take it off the homepage. Change `order` to move an entry. To keep a project but remove its image, remove the whole `image` block and the unused image file. The project description will occupy the same preview area as a project image, above its category and title. For IM200, place a cleared screenshot at `src/content/projects/im200-sheet-mapper/preview.png` and set `image.src` to `./preview.png` with a descriptive `image.alt`.

When case-study pages are introduced, write the narrative beneath the closing `---` in the same file. The current homepage uses the fields above it.

## Change the design

Edit the custom properties in [global.css](src/styles/global.css) for shared colors, type sizes, spacing, content width, and dividers. Layout rules that apply to only one part of the page live in that component's `<style>` block.

| File | Purpose |
| --- | --- |
| [index.astro](src/pages/index.astro) | Arranges homepage sections in reading order and builds navigation from available content. |
| [Icon.astro](src/components/Icon.astro) | Inline monochrome icons and social brand marks. |
| [BackgroundEntryHeading.astro](src/components/BackgroundEntryHeading.astro) | Shared organization heading with a local logo or contextual icon. |
| [ProjectPreview.astro](src/components/ProjectPreview.astro) | Renders each project's text and optional image. |
| [BaseLayout.astro](src/layouts/BaseLayout.astro) | Defines document metadata, navigation, skip link, and footer. |
| [content.config.ts](src/content.config.ts) | Defines and validates the required project fields. |
| [src/assets/fonts](src/assets/fonts) | Contains the self-hosted Geist font. Its [license](public/licenses/geist-OFL.txt) ships with the site. |

## Check and build

```sh
npm run check
npm run build
npm run preview
```

The checker validates Astro and TypeScript. The build validates the project entries and generates the static site in `dist/`. Open the preview URL to inspect the production output.

## Publishing

The production site is [mingu0214.github.io](https://mingu0214.github.io/). Astro builds a static site at the root path `/`. The [GitHub Pages workflow](.github/workflows/pages.yml) checks and builds pull requests to `main`, and deploys only successful builds from `main`.

### First release

1. On GitHub, open the repository's **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)
2. Push the reviewed release branch, open a pull request into `main`, and review the changed files and **Check and build** result. Merge the pull request when it is ready to publish.
3. Open **Actions → GitHub Pages** and check the run for the new commit on `main`. When **Publish to GitHub Pages** succeeds, open the production URL and check the homepage, navigation, and project image.

### Future content updates

1. Create a new branch from the latest `main`. Make the edits in the data or project files described above.
2. Run `npm run check` and `npm run build`. Review the output with `npm run preview`. Check that any new links work and any downloads, screenshots, and photos are ready for public release.
3. Commit the source files, push the branch, and open a pull request into `main`. After review and a passing build, merge it. The push to `main` starts the deployment.
4. Confirm the run in **Actions → GitHub Pages** and check the live site. To retry, rerun the failed run or choose **Run workflow** on `main`.
