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

Open [profile.json](src/data/profile.json). Change the values in double quotes and preserve the keys and commas. The name appears in the header, footer, and page title. The identifier, greeting, headline, and introduction form the hero. The introduction also supplies the page description. Changing `links.github` updates both GitHub links.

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

**Remove or reorder.** Remove a project's folder to take it off the homepage. Change `order` to move an entry. To keep a project but remove its image, remove the whole `image` block and the unused image file. The preview will use the text-led layout.

When case-study pages are introduced, write the narrative beneath the closing `---` in the same file. The current homepage uses the fields above it.

## Change the design

Edit the custom properties in [global.css](src/styles/global.css) for shared colors, type sizes, spacing, content width, and dividers. Layout rules that apply to only one part of the page live in that component's `<style>` block.

| File | Purpose |
| --- | --- |
| [index.astro](src/pages/index.astro) | Arranges the hero and the sorted project collection. |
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

## Future sections and publishing

Add experience, education, and technical capabilities as separate, ordered data files in `src/data/` when their sections are implemented. Keep editing instructions here beside the instructions for profile content. When the résumé link is added, document the PDF's stable path so it can be replaced in place.

This milestone runs locally on the feature branch. The production build is ready to preview in `dist/`. Add the GitHub Pages release steps here when the deployment workflow is introduced.
