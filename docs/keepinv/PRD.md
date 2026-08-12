# Keep Inv Product Requirements Document

## Overview

Keep Inventory — A Generic Inventory Management System w/ POS. can be support RFID imagine Auditing thousands of assets with just few seconds and you can identify if something is missing. Also a modern and user friendly POS with printer integrated. This software alone will sells for as low as ₱1,299 alone for a lifetime access, we also offer devices that runs with it depending with their budget. (low budget = thermal and label printer + barcode) (with budget = thermal and label printer + Handheld RFID). Aside from being fast and efficient it also solve anti theft of staff.

- live: https://app.keepinv.com

## Pricing offer

> **Superseded 2026-08-12.** The site no longer sells BASIC and PRO. There is one
> software price, ₱1,499, with every feature included, plus three hardware bundles that
> include that license: Counter Bundle ₱4,499 (receipt printer + barcode reader +
> starter thermal rolls), Counter & Stockroom ₱7,999 (receipt printer + barcode reader +
> label printer + rolls for both), and RFID Sweep ₱34,999 (handheld RFID reader + 1,000
> RFID tags + receipt printer, no label printer since the tags replace shelf labels).
> The first two are barcode setups and say so on the card. What ships is in
> `components/keepinv/pricing.tsx` and `lib/schema.ts`.
> The tiers below are kept as the record of what was offered before.

1. Software only - BASIC
- Inventory Only: Those who didn't need a POS since they just wanna track Assets 
- ₱1,299 lifetime access 
- Buy their own device
- Some PRO features will not be available for them to use (but not that big of a deal)

2. Software only - PRO
- Inventory + POS: Those who's selling a product and need to track what's being sold.
- ₱1,499 lifetime access
- Buy their own device
- All Features will be available

3. Package including relevant Devices
- CTA: Send us Message in our facebook page.

4. Change Request
- if they want a feature that is currently not developed they can contact us. 
- with that they will purchase separate domain (or we will offer) and we will charged them flat labor rate ₱650.00 + Complexity of their request charged per hour
- please see: `docs/keepinv/change-request.png` for computation details.