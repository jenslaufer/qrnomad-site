import type { Post } from '.'

export default {
    slug: 'qr-code-expired',
    title: 'QR Code Expired? Why It Happens and How to Fix It',
    description: 'A printed QR code that suddenly shows "expired" or an upgrade page was a dynamic code on a trial or lapsed plan. What you can do now.',
    date: '2026-11-28',
    body: `
Someone scans your QR code and gets a page that says the code has expired, been deactivated, or needs an upgrade. Your print is still fine. What stopped is the service behind it.

Here is why it happens, what you can still do, and how to avoid it next time.

## Why a QR code "expires"

The pattern on paper can't expire. It's ink. What can stop is a forwarding service.

Codes that expire are almost always **dynamic codes**. They don't contain your link. They contain a short address on the QR provider's domain, and the provider forwards every scan to your link. When the provider stops forwarding, the scan ends on their page instead of yours.

Common reasons:

- **The free trial ended.** Some generators create dynamic codes by default and stop forwarding after a trial period unless you pay.
- **The subscription lapsed.** A card expired, a renewal failed, or someone cancelled the plan.
- **The account was closed** or the person who made it left the company.
- **The provider changed its terms** or shut down.

A **static code** can't expire this way, because it holds your link directly. If a static code stops working, the problem is the page it links to: deleted, moved or offline.

## How to tell which case you have

Scan the code and look at the address before the page loads.

- **A short address on a QR provider's domain:** dynamic code, the provider stopped forwarding.
- **Your own link, but an error page:** static code, the target page is gone. Fix the page or redirect the address, as explained in [editing a QR code after printing](/blog/edit-qr-code-after-printing/).

## How to fix an expired dynamic code

### 1. Reactivate the account, if you can

If you know which provider made the code and can log in, renewing the plan usually restores forwarding immediately. Check the price first. Renewing to save a big print run is often cheaper than reprinting, but compare.

### 2. If you can't reactivate it

If the account is gone, the trial can't be extended, or the provider no longer exists, the printed code can't be repaired. The short address belongs to the provider, and only they can forward it.

What's left:

- **Cover it.** A sticker with a new code over the old one is the fastest fix for menus, table tents and signs.
- **Add a fallback.** Print your web address in plain text next to the new code, so people can still find you if a code fails.
- **Reprint** packaging and long-lived material with a code you control.

## How to make sure it doesn't happen again

**Know what you're printing.** Before any print run, scan the code and check whether it shows your link or the provider's address.

**Use a static code when the link won't change.** It never expires, and no account is needed. See [how to make a QR code that doesn't expire](/blog/qr-code-that-doesnt-expire/).

**Link to your own domain.** Even a static code is only as permanent as its target. A page on your own website can be updated or redirected. A third-party link can't.

**If you need a dynamic code, check the exit terms before you print:**

- Is there an automatic renewal, or do you renew yourself?
- Are you warned before codes stop?
- Is there a grace period after the plan ends?
- Can you export your codes and their destinations?

**Keep the login with the business,** not with one employee's personal email.

## What we do differently

QRnomad's free codes are static: no trial, no account, and scans never touch our servers. Nothing on our side can make them expire.

Editable codes are dynamic and cost one yearly price. There is no automatic renewal. We email you 30 and 7 days before your year ends. After it ends, your codes show a notice with your link for 30 days, so scanners still reach you while you decide. You can export all codes and links anytime.

[Create a free QR code](/#generator) that will still work in ten years.
`,
} satisfies Post
