# World Night Lights by Country, 1992–2025 — dataset

Total night-time light seen from space, added up by country and year, from two satellite records:

- **DMSP** (older satellites), 1992–2011: harmonized DMSP-OLS data of Li et al. (2020)
- **VIIRS** (newer satellite), 2012–2025: Annual VIIRS Nighttime Lights V2.1/V2.2, Earth Observation Group

Interactive map (English): https://www.xsciens.com/en/night-lights-map-en/
Interactive map (Japanese / 日本語): https://www.xsciens.com/night-lights-map/
Publisher: Xsciens · Data as of 2026-12-19

The map can open on any country and pair of years, for example Ukraine 2021 → 2022:
https://www.xsciens.com/en/night-lights-map-en/?c=UA&y=2022&from=2021

## File

| File | Rows | Contents |
|---|---|---|
| `xsciens-night-lights-by-country-1992-2025.csv` | 8,018 | One row per country and year, both satellite periods |

UTF-8 with BOM (opens correctly in Excel).

## Columns

country_code, country, country_ja, satellite, year, night_light, unit, population_thousands, light_per_1000_people, per_1000_people_unit

- `satellite`: `DMSP` (1992–2011) or `VIIRS` (2012–2025)
- `night_light`: total light of the country. VIIRS is in MW/sr (megawatts per steradian: radiance times ground area, summed). DMSP is the sum of calibrated brightness values (DN), in units of 10^4.
- `population_thousands`: World Bank World Development Indicators. Blank where not available (for example Taiwan).
- `light_per_1000_people`: `night_light` per 1,000 people (W/sr for VIIRS, DN for DMSP)

**Do not compare the two periods directly.** DMSP saturates in bright city centres and measures a different quantity. Compare changes within each period.

Light from gas flares at oil fields is included, which raises values for oil producers. Many countries show a rise of a few percent from 2016 to 2017 that may come from the source data. White LED lighting is picked up less well by VIIRS, so some drops (for example France after 2022) may partly reflect measurement.

## Method

Xsciens aggregated the annual images on a 0.1° (about 11 km) grid and assigned each cell to a country using Natural Earth boundaries.

## Sources

- Earth Observation Group, Payne Institute for Public Policy, Colorado School of Mines. Annual VIIRS Nighttime Lights V2.1/V2.2 (annual average with background removed), CC BY 4.0. Elvidge et al. (2021), Remote Sensing 13(5):922.
- Li, X., Zhou, Y., Zhao, M., Zhao, X. (2020). Harmonization of DMSP and VIIRS nighttime light data from 1992-2024 at the global scale. figshare, doi:10.6084/m9.figshare.9828827.v10, CC BY 4.0. Scientific Data 7:168.
- World Bank, World Development Indicators (population), CC BY 4.0.
- Natural Earth (boundaries), public domain.

## License

CC BY 4.0. You may share and adapt the data, including commercially, as long as you credit "Xsciens — World Night Lights Map" with a link to https://www.xsciens.com/en/night-lights-map-en/ and credit the original data sources above.

## How to cite

Xsciens. World Night Lights Map (dataset, 2026-12-19). https://www.xsciens.com/en/night-lights-map-en/

## Corrections

Spotted a problem? Please open an issue.
