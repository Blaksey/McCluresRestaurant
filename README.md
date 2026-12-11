# McClure's Restaurant Website

McClure's Restaurant Website - A static website for McClure's Restaurant featuring menu, locations, photos, and more.

## Local Development

To test the site locally, run a local server so the food menu can fetch its JSON data:

```bash
npx serve
```

Then open your browser to the URL shown (typically `http://localhost:3000`).

Edit `navbar.html` or `footer.html` to change the shared navigation or footer, then run `node sync-layout.mjs` and include the updated pages in the changeset. Run `node sync-layout.mjs --check` to verify that the generated markup is up to date.

## Features

- Header and footer included in the initial HTML from shared templates
- Responsive design for mobile and desktop
- Photo gallery with real food images
- Multiple pages: Home, Menu, Locations, Apparel, Photos, Apply, History

## Deployment

This site is hosted on Cloudflare Pages and can be accessed at:
- `https://mccluresrestaurant.com`
