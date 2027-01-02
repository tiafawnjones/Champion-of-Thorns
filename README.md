# Tia Jones author website

The official site for *Champion of Thorns* is served by GitHub Pages from the root of `main` at [tiajonesbooks.com](https://tiajonesbooks.com/).

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local site](http://127.0.0.1:8000/). The pages use static HTML, CSS, locally hosted fonts, and a small script for the field guide.

## Site content

- `index.html` is the homepage. The cover, release date and preorder links lead to the book and shop.
- `/champion-of-thorns/` contains the synopsis, character art, publication details, book metadata and early praise.
- `/shop/` contains signed hardcover and Kindle preorder links.
- `/averen/` is the field guide and `/about/` is the author profile.
- `/reviews/` contains the reader room, review platforms, book club questions and printable bookmarks.
- `/join/` contains both applications. The Inkbound login always goes to the protected `/inkbound/` page.
- Public pages use static headers and footers, `assets/pages.css` and `assets/pages.js`. Keep menus in sync and preserve the old fragment redirects when moving content.
- `assets/character-art-bookmarks.pdf` is a US Letter sheet with two 2 × 6 inch bookmarks. The two WebP previews come from the print file and feature the author’s original character art.
- `assets/tressa-cairn.webp` and `assets/found-family.webp` are lossless copies of the two author-supplied illustrations.
- `assets/field-guide.js` adds keyboard-operable tabs and entry-specific links. The HTML also exposes each entry as a standalone section.
- `assets/fonts/` contains Cormorant Garamond and DM Sans with their open font licenses.

The claiming mark and the two manuscript quotations follow the author-supplied chapter four description. The synopsis follows Tia’s corrected description. [Author’s publication notes](https://www.goodreads.com/topic/show/24884495-new-book-champion-of-thorns-by-tia-jones)

Artwork provenance is recorded in [ASSET-PROMPTS.md](ASSET-PROMPTS.md).
