# Hostinger Upload Instructions

Upload the contents of `hostinger-portfolio-upload.zip` to your Hostinger website folder, usually `public_html`.

## Files Needed

The ZIP includes:

- `index.html` - public portfolio page
- `admin.html` - browser-based content editor
- `.htaccess` - Hostinger/Apache settings
- `assets/` - images, styles, scripts, resume, and CV files

## How to Upload

1. Open Hostinger hPanel.
2. Go to **Websites** > your website > **File Manager**.
3. Open `public_html`.
4. Upload `hostinger-portfolio-upload.zip`.
5. Extract the ZIP inside `public_html`.
6. Make sure `index.html` is directly inside `public_html`, not inside another nested folder.

## Pages

- Public portfolio: `https://yourdomain.com/`
- Content editor: `https://yourdomain.com/admin.html`

## Important Note

The editor uses browser storage because this is a static website. Changes made in `admin.html` are saved in the current browser. Use **Export JSON** and **Import JSON** in the editor to back up or move your edits.
