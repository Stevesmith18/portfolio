# My portfolio

A one-page personal portfolio built with React, Tailwind CSS and Vite.

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (the LTS version), then open a **new** terminal.
2. In this folder, run:

   ```
   npm install
   npm run dev
   ```

3. Open the address it prints, usually http://localhost:5173. Press `Ctrl+C` to stop.

If PowerShell says that running scripts is disabled, type `npm.cmd` instead of `npm`.

## Make it yours

Nearly all the text is in `src/data/portfolio.js`: your name, bio, projects, education, skills, email and links.
The skill levels are estimates, so change them to match your own.

- **Photo:** put the file in `public`, then write its name in `portfolio.js`, for example `/me.jpg`.
- **Colours and fonts:** change the values under `@theme` in `src/index.css`.
- **Sections:** each one is a file in `src/components`.

The contact form opens the visitor's email app with the message filled in. It doesn't need a server.

## Put it online

The live site is at https://stevesmith18.github.io/portfolio/

Every push to the `main` branch rebuilds and publishes it through GitHub Pages. The setup is in `.github/workflows/deploy.yml`.

To host it somewhere else, run `npm run build` and upload the `dist` folder it creates.
