import type { Post } from '.'

export default {
    slug: 'qr-code-menu-restaurant',
    title: 'QR Code Menu for Restaurants: A Practical Setup Guide',
    description: 'How to set up a QR code menu that guests can scan and you can update without reprinting: format, hosting, print size and placement.',
    date: '2026-11-28',
    body: `
A QR code menu saves printing costs and lets you change prices without new cards. It also has one classic failure: the menu changes, the link changes, and every table now has a code that opens the old menu or nothing at all.

This guide sets it up so that never happens.

## Step 1: Decide where the menu lives

The QR code only opens a link. What matters is what's behind it. Three common choices:

- **A PDF of your menu.** Easiest if you already design a printed menu. Keep it small (under 2 MB) so it opens fast on mobile data.
- **A page on your website.** Better on phones: text fits the screen, it loads fast, and search engines can read it.
- **A menu or ordering platform.** Fine if you already use one, but the link belongs to the platform. If you switch providers, the link changes.

Whatever you pick, the rule is the same: **the address must stay the same when the menu changes.**

## Step 2: Choose the right kind of QR code

### Option A: Static code + stable address (free)

If the menu lives on your own website, print a free static code that points to a fixed address such as yourrestaurant.com/menu.

When the menu changes, update that page or upload the new PDF under exactly the same file name. The code never changes, and it never expires because no QR service is involved.

This is the best option if you control your website and are disciplined about the address.

### Option B: Editable (dynamic) code

If the menu lives on a platform, in a file-sharing service, or you are not sure where it will be next year, use an editable code. The printed code points to the QR service, and you change the destination in a dashboard whenever you like.

Good reasons to go editable:

- You switch between lunch, dinner and seasonal menus at different links.
- You might change your menu platform or website later.
- You want to see how many guests scan the code, and when.

Keep in mind that a dynamic code depends on the plan. Read [why QR codes expire](/blog/qr-code-expired/) before choosing a provider.

## Step 3: Print it so it scans

- **Size:** at least 2.5 cm (1 in) per side for table tents and stickers. Bigger for wall signs: about 1 cm of code per 10 cm of scanning distance.
- **Quiet zone:** leave a blank margin around the code, about four squares wide. Don't let a frame or text touch it.
- **Contrast:** dark code on a light background. Avoid light-on-dark and busy backgrounds.
- **Surface:** matte beats glossy. Glare under restaurant lighting makes codes hard to scan.
- **Format:** use the SVG file for print so the edges stay sharp.

## Step 4: Place it where guests look

- On every table, at eye level when seated: table tents, stickers or coasters.
- At the entrance or window, so people can check the menu before they come in.
- On takeaway bags and receipts, so guests can order again.

Add a short line next to the code, like "Scan for our menu". Guests scan more when they know what they get.

## Step 5: Keep a plan B

- Keep a few printed menus for guests without a phone or with a dead battery.
- Print your web address in text under the code.
- Test the code after every menu update: scan it with two phones and check that the current menu opens.

## Common mistakes

- **Renaming the PDF** after an update. The old link breaks, every table code with it.
- **Linking to a shared-drive file** that requires a login or changes its address when replaced.
- **Using a "free" generator that makes dynamic codes on a trial.** The codes stop working a few weeks after you printed them.
- **Printing too small** or on glossy laminate.

## Quick checklist

1. Menu lives at an address that won't change, or you use an editable code.
2. Code tested with two phones before printing.
3. SVG file, at least 2.5 cm per side, with a blank margin.
4. Placed on every table and at the entrance.
5. Paper backup menus on hand.

With QRnomad you can [create a free QR code](/#generator) for a menu on your own site, or make it editable so you can point it to a new menu anytime. One yearly price, unlimited codes, scan stats included.
`,
} satisfies Post
