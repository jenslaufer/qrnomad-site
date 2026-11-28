import type { Post } from '.'

export default {
    slug: 'static-vs-dynamic-qr-code',
    title: 'Static vs Dynamic QR Code: Which One Do You Need?',
    description: 'Static QR codes are free and never expire. Dynamic codes let you change the link after printing. How each works and when to pick which.',
    date: '2026-11-28',
    body: `
Every QR code generator asks the same question sooner or later: static or dynamic? The answer decides two things. Whether you can change the link after printing, and whether the code keeps working when you stop paying.

Here is how both work, and a simple rule for picking one.

## How a static QR code works

A static QR code stores your link inside the black-and-white pattern itself. When a phone scans it, the camera decodes the pattern, finds your link and opens it. Nothing sits in between.

That has three consequences:

- **It never expires.** There is no server that can switch it off. The code works as long as the page it links to exists.
- **It is free.** Nobody runs anything for you, so there is nothing to pay for.
- **It can't be changed.** The link is the pattern. A new link means a new pattern, which means a new print.

Static codes also get denser as the link gets longer. A short link gives a clean code with big squares. A long tracking URL gives a busy pattern that needs more print size to scan well.

## How a dynamic QR code works

A dynamic QR code stores a short, fixed address that belongs to the QR service, for example go.qrnomad.com/abc123. When someone scans it, the phone opens that address, and the service forwards the visitor to your actual link.

Because the printed code only holds the short address, the service can change where it forwards to. You edit the destination in a dashboard. Every printed copy follows at once.

That forwarding step also allows scan statistics: how many scans per day, roughly from which country, on which kind of device.

The trade-off: the forwarding runs on the service's servers, and the service charges for it. When the plan ends, the forwarding stops, and the printed code stops leading anywhere useful. That is true for every dynamic QR provider, because it is how the technology works.

## Static vs dynamic at a glance

| | Static | Dynamic |
|---|---|---|
| What the code holds | Your link | A short address of the QR service |
| Change the link after printing | No | Yes, anytime |
| Scan statistics | No | Yes |
| Expires | Never | When the plan ends |
| Cost | Free | Paid plan |
| Pattern density | Grows with link length | Always short and clean |

## Which one should you pick?

Ask one question: **will this link ever need to change while the print is still out there?**

Pick **static** when:

- The link points to a page you control and will keep at the same address, such as your homepage.
- The print has a short life: a one-off event flyer, a handout, a slide.
- The code must work for years with no account and no bill, for example on a plaque or a product label.

Pick **dynamic** when:

- The print is expensive or hard to replace: packaging, signs, shop windows, vehicle wraps, large print runs.
- The content behind the code will change: menus, price lists, campaign pages, event schedules.
- You want to know whether the print actually gets scanned.
- You are not sure yet where the link should finally go.

A useful middle path: if you control a website, you can print a static code that points to a stable page on your own domain, say yourshop.com/menu, and update that page instead. That gives you an editable target with no QR subscription. It only works if you really keep that page alive at that address.

## Common mistakes

**Making a "free" code that is actually dynamic.** Some generators create dynamic codes by default and call them free during a trial. When the trial ends, the code stops forwarding. If you were never asked to choose, check what you got before you print. Our guide on [why QR codes expire](/blog/qr-code-expired/) explains how to tell.

**Printing a static code with a link that will change.** A static code for a PDF menu works until you rename the PDF. Then every table has a broken code.

**Choosing dynamic for a print you will throw away next week.** You pay for flexibility you never use.

## Can you switch later?

Not on the same print. A static code can't become dynamic, because its link is baked into the pattern. A dynamic code can't become static either: it will always point at the service's address. Decide before the code goes to the printer.

## The short version

Static is free and permanent, but frozen. Dynamic is flexible and measurable, but it runs on a plan. If the link might change while the print is in use, go dynamic. Otherwise, static is all you need.

With QRnomad you can [create a free static code](/#generator) with no signup, or make it editable for one yearly price, with no trial and no automatic renewal.
`,
} satisfies Post
