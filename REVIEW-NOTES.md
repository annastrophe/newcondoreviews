# Review notes — 2026-12-07

Weekly update. This week there were no changes to existing projects that news or developer sources confirmed, so nothing went to main. Two new EC projects (stage 1) are on this branch for review.

## 1. Miltonia Close EC (new project + stage 1 article)

Files: `src/content/projects/miltonia-close-ec.md`, `src/content/articles/miltonia-close-ec-land-sale.md`

- **Unit count: "About 430–450".** 99.co says the site yields about 430. EdgeProp's photo caption also says 430, but its text says Hoi Hup plans about 450. HDB's EC-sites-sold PDF gives no unit count.
  - https://www.99.co/singapore/insider/miltonia-close-yishun-executive-condo/
  - https://www.edgeprop.sg/property-news/hoi-hup-realty-submits-top-bid-732-psf-ppr-miltonia-close-ec-site
- **Award date: "awarded 21 Apr 2026".** HDB's EC-sites-sold PDF says 21/04/2026, but HDB's "Final Tender Result" news page is dated 20 April 2026.
  - https://www.hdb.gov.sg/-/media/business-partners/land-developers-and-land-users/buying-land-land-sales/sites-sold-by-hdb/ec-sites-sold.pdf
  - https://www.hdb.gov.sg/hdb-pulse/news/2026/final-tender-result-for-land-parcel-at-miltonia-close
- **Policy claim: "reported to keep the 5-year MOP".** We inferred this because the tender closed on 14 Apr 2026, before the 8 May 2026 changes, which is consistent with how the site already treats the other four old-rule ECs. No government page we read confirms the cut-off rule for this site.
- **Schools: "within 2km (reported)".** Only 99.co lists them, with no individual distances. No primary school is claimed within 1km.
- **Upcoming: "Orchid Country Club site … reported as expected to be rezoned for housing".** The only source is 99.co; we found no URA confirmation.
- **Estimates:** `typicalSizes` (900/1,100/1,300 sq ft) are our placeholders, labelled "approx.". `estimate` 1,700–1,850 psf comes from the analysts quoted in EdgeProp (SRI $1,700–1,800; PropNex above $1,800).
- **sortDate 2027-09-30** is for ordering only. There is no launch date; `previewDate` says "To be announced".
- The track record (Hundred Palms, Rivercove, Parc Canberra, Novo Place) is confirmed by EdgeProp:
  - https://www.edgeprop.sg/property-news/hoi-hup-sunway-previews-novo-place-amid-limited-executive-condo-supply-starting-1489-psf
  - https://www.edgeprop.sg/property-news/close-80-rivercove-residences-sold-first-day-average-965-psf

## 2. Canberra Drive EC (new project + stage 1 article)

Files: `src/content/projects/canberra-drive-ec.md`, `src/content/articles/canberra-drive-ec-land-sale.md`

- **Developer names.** HDB's PDF lists the tenderers as "SNC3 Realty, HS Invesco and Kay Lim Realty". EdgeProp and Stacked name the parent groups as "Santarli Realty, Kay Lim Holdings, Heeton Holdings, Sunray Group Holdings". 99.co uses the HDB names and calls the consortium "Santarli-led". We used the HDB names and attributed the parent groups to news reports. No developer has confirmed which brand will market the project.
  - https://www.hdb.gov.sg/-/media/business-partners/land-developers-and-land-users/buying-land-land-sales/sites-sold-by-hdb/ec-sites-sold.pdf
  - https://www.edgeprop.sg/property-news/canberra-drive-ec-site-draws-most-bids-eight-years-sets-new-record-land-price-825-psf-ppr
  - https://stackedhomes.com/canberra-ec-record-land-price-10-year-mop/
- **Policy claims:** "10-year MOP", "no Deferred Payment Scheme", "90% of units go to first-timer families during a two-year priority period". These come from EdgeProp, 99.co and Stacked. We could not open an HDB or MND page that states them. The rule requires a government source, so this item is held.
- **Track record has only one entry** (Altura EC: Qingjian + Santarli, 61% sold on launch day, $1,433 psf avg, per EdgeProp). We could not confirm the Heeton, Kay Lim or Sunray EC records in a news source, and the template asks for 2–4 entries.
  - https://edgeprop.sg/property-news/altura-ec-sells-61-units-launch-day-hits-record-high-average-price-1433-psf
- **Bid table name differences:** for the rank 2–4 bidders, 99.co gives SPV names and EdgeProp gives parent-group names. We used the EdgeProp parent names (Intrepid/Hong Leong + TID; Apex Asia, BHCC; Chan Rong Fen Construction + BS Capital).
- **MRT walk: "within about 10 minutes on foot".** ERA says within a 10-minute walk; EdgeProp says about five minutes. We used the more conservative figure.
- **Upcoming: "Sembawang Shipyard redevelopment … after operations wind down around 2028".** The only source is ERA's commentary.
  - https://www.era.com.sg/press-release/commentary-on-canberra-drive-ec-gls-opening
- **Estimates:** `estimate` 1,850–1,950 psf comes from PropNex (~$1,900) and Mogul.sg ($1,850–1,920 median), per EdgeProp and Stacked. `typicalSizes` are our placeholders, labelled "approx.".

## Not changed

- Affordability calculator: we found no MAS/IRAS change to TDSR, MSR, LTV or BSD tiers in this check, so the component is unchanged.
