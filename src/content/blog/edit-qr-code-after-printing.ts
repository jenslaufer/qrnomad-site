import type { Post } from '.'

export default {
    slug: 'edit-qr-code-after-printing',
    title: 'Can You Edit a QR Code After Printing? Yes, If…',
    description: 'You can change where a printed QR code leads only if it is dynamic, or if it points to a page you control. How to check yours and what to do.',
    date: '2026-11-28',
    body: `
Your menus are printed. Your flyers are out. Now the link needs to change: the prices went up, the website moved, or there is a typo in the address.

Whether you can fix that without reprinting depends on one thing: what the code actually contains.

## Step 1: Find out what your code holds

Scan the printed code with your phone camera. Before you tap, look at the address it shows.

- **It shows your link directly** (for example yourshop.com/menu.pdf). This is a **static code**. The link is stored in the pattern.
- **It shows a short address on a QR service's domain** (for example go.qrnomad.com/abc123). This is a **dynamic code**. The service forwards the scan to your link.

## If it's a dynamic code: edit the destination

This is exactly what dynamic codes are for.

1. Log in to the account of the service that created the code.
2. Open the code and change its destination link.
3. Save, then scan a printed copy to confirm it opens the new page.

The printed pattern stays the same. Only the forwarding changes, so every copy already out there follows the new link immediately.

If you can't log in, because the account was a trial or someone else created it, you can't edit the code. Your options then are the same as for a static code below.

## If it's a static code: three options

A static code can't be edited. The link is the pattern, and changing the link means a different pattern. But you are not always stuck.

### Option A: Change what the link opens

Often the link itself can stay. If the code points to a page on your own website, update the content of that page instead of the code.

- For a PDF menu: upload the new PDF under **exactly the same file name and address**, replacing the old one.
- For a web page: edit the page, keep its address.

This is the cheapest fix and works for most menus and info pages.

### Option B: Redirect the old address

If the content has to live somewhere else now, set up a redirect on your website from the old address to the new one. Most website builders and hosting panels offer this as a "301 redirect". Every scan of the old code lands on the new page.

This only works if the old link is on a domain you control. If it points to a file-sharing link, a link-in-bio service or someone else's site, you can't redirect it.

### Option C: Reprint, and make the next code editable

If the link points somewhere you don't control, or the domain is gone, there is no way around a new print. A sticker over the old code is a quick stopgap for menus and signs.

For the reprint, decide whether the link might change again. If yes, use an editable (dynamic) code this time, so the next change is a one-minute edit.

## Static or dynamic for your next print?

| Your situation | Best choice |
|---|---|
| Link points to a page you control and will keep | Static code |
| Content changes often (menus, prices, events) | Dynamic code, or a static code on a stable page of your own |
| Expensive print: packaging, signs, large runs | Dynamic code |
| You want to know how often it gets scanned | Dynamic code |
| One-off event flyer | Static code |

The full comparison is in [static vs dynamic QR codes](/blog/static-vs-dynamic-qr-code/).

## Before you print an editable code

A dynamic code depends on the service that forwards it. Check three things:

- **What happens when the plan ends.** A dynamic code works only as long as its forwarding runs. Look for warning emails and a grace period.
- **Automatic renewal.** Know whether you will be charged without being asked.
- **Export.** Make sure you can download a list of your codes and where they lead.

QRnomad's editable codes cost one yearly price for unlimited codes, with no automatic renewal: we email you before your year ends, and you renew yourself. You can change destinations anytime and export them as a list.

[Create your QR code](/#generator) and choose "editable" before it goes to the printer.
`,
} satisfies Post
