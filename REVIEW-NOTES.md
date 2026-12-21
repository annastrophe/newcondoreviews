# Review notes — 21 Dec 2026

Not published. Merge this branch (or reply in the weekly-update chat) to publish.

## 1. Solano Grand — preview dates, booking date, unit mix

Files: `src/content/projects/solano-grand.md`, `src/content/articles/solano-grand-confirmed-details.md`

- **Preview / e-applications "9–19 Jan 2027"**, price release "11–12 Feb 2027", booking "13 Feb 2027".
  Why in doubt: agent pages only, and they disagree on the start date. HDB EC (updated 20 Dec) and
  PropertyReviewSG say 9 Jan (HDB EC strikes through an earlier 8 Jan); NewLaunchesCondo (14 Dec) and
  SingaporeEC say 8 Jan. SingaporeEC says the dates are "not yet announced by CDL". No CDL release or
  news article found. Kept `preview.status: target`.
- **Unit mix: 102 × 3BR+study (861/947 sq ft), 124 × 4BR (1,033/1,076), 51 × 4BR+study (~1,140), 23 × 5BR (~1,227) = 300.**
  Why in doubt: two agent pages agree (HDB EC, PropertyReviewSG), but SingaporeEC gives different
  indicative sizes (3BR 872–1,050, 4BR 1,200–1,320, 5BR 1,450–1,580 sq ft). `typicalSizes` were
  replaced with the HDB EC/PropertyReviewSG sizes, which changes the affordability calculator.
- **Units "About 300–302"**: SingaporeEC attributes 300 to CDL's 3Q 2026 operational update (11 Nov 2026); not checked on SGX.

Sources:
- https://www.hdbec.sg/solano-grand-ec/
- https://propertyreviewsg.com/solano-grand-ec/
- https://newlaunchescondo.sg/executive-condo-launch-2026/
- https://www.singaporeec.sg/solanograndec

Note: the preview is about three weeks away. A stage 3 review was NOT drafted because the dates,
unit mix and prices aren't confirmed by CDL. If CDL publishes them before 28 Dec, next week's run
will write it.
