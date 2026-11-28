import type { Post } from '.'

export default {
    slug: 'qr-code-that-doesnt-expire',
    title: 'How to Make a QR Code That Doesn’t Expire',
    description: 'Why some QR codes stop working after a trial, which codes never expire, and a checklist to make sure yours keeps working for years.',
    date: '2026-11-28',
    body: `
You print 500 flyers. Two weeks later, people tell you the QR code opens a page asking you to upgrade. The code has "expired".

QR codes themselves don't expire. A QR code is just a pattern. What expires is the service behind certain codes. Once you know which codes depend on a service, making one that lasts is easy.

## Why some QR codes stop working

There are two kinds of QR codes.

A **static code** holds your link directly in the pattern. The phone reads the link and opens it. No server is involved, so nothing can switch it off.

A **dynamic code** holds a short address of the QR service. The service forwards each scan to your link. If the service stops forwarding, because a trial ended, a plan lapsed or the company shut down, the code leads to an error or a sales page instead of your content.

So when people search for "a QR code that doesn't expire", they almost always mean: a code that does not depend on someone else's server.

## The code that never expires: static

A static QR code works as long as two things are true:

1. The pattern is still readable (not torn, faded or printed too small).
2. The page it links to still exists.

That's it. No account, no plan, no renewal date. You could make it today and it would still scan in twenty years, as long as the link still works.

The limit: you can't change the link after printing. If you need that, read on.

## How to check whether a code is static or dynamic

Before you print a code from any generator, scan it with your phone and look at the address it shows before opening.

- If it shows **your own link** (yourshop.com/menu), it's static.
- If it shows **a short address on the generator's domain** (something like qr.example/x7Kd2), it's dynamic. It will stop working when that service stops forwarding.

Also read the generator's terms for words like "trial", "14 days" or "deactivated". If you didn't pay and never chose between static and dynamic, assume you got a dynamic code on a trial.

## Checklist: a QR code that keeps working for years

- **Use a static code** if the link will never change.
- **Link to a page you control.** A code is only as permanent as the page behind it. Your own domain beats a link-in-bio tool or a file-sharing link that may change.
- **Keep the link short.** Shorter links give simpler patterns that scan from further away and survive wear better.
- **Use SVG for print.** It stays sharp at any size. PNG is fine for screens.
- **Leave a quiet zone.** Keep a blank margin of about four squares' width around the code. Printers love to crop it.
- **Print it big enough.** Around 2 cm (0.8 in) per side is a common minimum for close-up scanning. For posters, plan roughly 1 cm of code per 10 cm of scanning distance.
- **Test before the full print run.** Scan a proof with two different phones, in normal light.

## When you need a code you can change

Sometimes the link must change: a seasonal menu, a moved website, a new campaign. Then you need a dynamic code, and you need to plan for the fact that it depends on a service.

Questions worth asking any provider:

- **What happens when my plan ends?** Do codes stop immediately, or is there a grace period?
- **Does it renew automatically?** Will I be warned before my codes stop?
- **Can I export my codes and destinations?** So you are not locked in without a record of what goes where.
- **Is the "free" plan really free,** or a trial that ends in days?

There is also a do-it-yourself route: print a static code that points to a stable page on your own domain, and change what that page shows or where it redirects. You get an editable code with no subscription, as long as you keep the domain running.

## How QRnomad handles this

We made the choice explicit, because the expiring "free" code is the most common QR trap.

- **Free codes are static.** No signup, no trial. Scans never touch our servers, so we couldn't switch them off even if we wanted to.
- **Editable codes are dynamic** and cost one yearly price. There is no automatic renewal: we email you 30 and 7 days before your year ends, and after that your codes show a notice with your link for 30 more days. You can export all your codes and links at any time.

[Create a free QR code that never expires](/#generator), or read [static vs dynamic QR codes](/blog/static-vs-dynamic-qr-code/) to decide which one fits your print.
`,
} satisfies Post
