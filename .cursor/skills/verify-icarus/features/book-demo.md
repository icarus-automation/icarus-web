# Book a demo

The contact page is how a visitor books a 30-minute demo or reaches the studio directly. The scheduler is a live Google Calendar embed. The phone, email, and Facebook row are the other doors.

## Sub-features

- `contact-heading` shows the invite to book.
- `contact-phone` offers the published phone as a tel link.
- `contact-email` offers the published inbox as a mailto link.
- `contact-facebook` offers the Facebook profile in a new tab.
- `contact-calendar` shows the live booking embed and stops there.

## How to get to it (user POV)

- Choose `Book a Free Demo` in the header (desktop), in the home hero, or in a page's closing band.
- On the FAQ page, choose `Ask us anything`.
- On `/solutions`, choose `Tell us about it`.
- Open `/contact` directly.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Viewport is 1280x800 after a fresh navigation.
- Do not choose a time in the calendar. That creates a real appointment.

- **Header entry.** From `/` at desktop width, click `Book a Free Demo` in the navigation's sibling control (the button-styled link in the header, outside the bar named `Main`). The URL is `/contact`.
- **Hero entry.** From `/`, click the `Book a Free Demo` link that sits beside `See what's already running`. The URL is `/contact`.
- **FAQ entry.** Open `/faq` and click `Ask us anything`. The URL is `/contact`.
- **Solutions entry.** Open `/solutions` and click `Tell us about it`. The URL is `/contact`.
- **Heading and channels.** On `/contact`, the heading reads `Book your free demo`. A link named with `Call or text` and `+63 991 789 7907` has href `tel:+639917897907`. A link named with `Email` and `operations@icarusautomation.tech` has href `mailto:operations@icarusautomation.tech`. A link named with `Facebook` and `Icarus.Automation` has href `https://www.facebook.com/profile.php?id=61582103931111`. The line `All three reach us, and we reply within one business day.` is visible.
- **Calendar.** The page includes an iframe named `Book a free demo with Icarus.Automation`. Read its `src` (from the snapshot, or from the DOM attribute if the snapshot omits it). The src starts with `https://calendar.google.com/calendar/appointments/schedules/`. Leave the frame alone.
- **Proof.** Save `artifacts/book-demo/channels.aria.txt` and `channels.png` showing the three channels and the booking iframe. `meta.txt` lists every entry point you drove. A run that only opened `/contact` directly has not proved the header, hero, FAQ, or solutions entries.

## Gotchas

- The scheduler is the production Google appointment calendar. Clicking a slot, or anything inside the iframe, can book a real meeting. The proof is the iframe name and src.
- The iframe is cross-origin. Its inner controls will not appear in the parent snapshot. That is expected. Do not treat a missing inner button as a broken embed.
- `Book a Free Demo` occurs more than once. Name which entry you clicked in `meta.txt`. The header one is visible at 1024px and up. At 390px it is inside the dialog named `Menu`.
- The Facebook link opens a new tab (`target` `_blank`). Read the href. Do not follow it.
- `tel:` and `mailto:` leave the browser. Read the href. Do not activate them.
- The visible heading is `Book your free demo` (an h2). The document title is `Book a Free Demo`. Assert the heading a visitor reads.
