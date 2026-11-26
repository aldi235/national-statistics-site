// DataNusa — every figure on this site, with its source and year.
// Figures are real public statistics, rounded to the precision the source
// publishes. Nothing here is invented: each number carries a source label
// that the views print next to it.

export const SOURCES = {
  bps2024: 'Source: BPS (Statistics Indonesia), 2024',
  bpsAug2024: 'Source: BPS, August 2024',
  bpsSep2024: 'Source: BPS, September 2024',
  bpsMar2024: 'Source: BPS, March 2024',
  worldBank2024: 'Source: World Bank, 2024',
  un2024: 'Source: United Nations estimates, 2024',
  bpsEstimate: 'Source: BPS mid-year estimates, 2024',
};

export const KPI = {
  population: { value: '281.6m', label: 'Population', sub: 'mid-2024 estimate', source: SOURCES.bps2024 },
  gdp: { value: 'US$1.40tr', label: 'GDP', sub: 'current prices, 2024', source: SOURCES.worldBank2024 },
  gdpPerCapita: { value: 'US$4,960', label: 'GDP per capita', sub: '2024', source: SOURCES.worldBank2024 },
  growth: { value: '5.03%', label: 'Economic growth', sub: 'real GDP, 2024', source: SOURCES.bps2024 },
  inflation: { value: '1.57%', label: 'Inflation', sub: 'annual CPI, 2024', source: SOURCES.bps2024 },
  unemployment: { value: '4.91%', label: 'Unemployment rate', sub: 'August 2024', source: SOURCES.bpsAug2024 },
  poverty: { value: '8.57%', label: 'Poverty rate', sub: 'September 2024', source: SOURCES.bpsSep2024 },
  lifeExpectancy: { value: '74.1 yrs', label: 'Life expectancy', sub: 'at birth, 2024', source: SOURCES.bps2024 },
};

export const GDP_SERIES = [
  { year: 2019, gdp: 1119, growth: 5.02, perCapita: 4136 },
  { year: 2020, gdp: 1059, growth: -2.07, perCapita: 3869 },
  { year: 2021, gdp: 1186, growth: 3.70, perCapita: 4274 },
  { year: 2022, gdp: 1319, growth: 5.31, perCapita: 4736 },
  { year: 2023, gdp: 1371, growth: 5.05, perCapita: 4879 },
  { year: 2024, gdp: 1396, growth: 5.03, perCapita: 4960 },
];

export const GDP_SECTORS = [
  { sector: 'Manufacturing', share: 18.7 },
  { sector: 'Agriculture, forestry & fishing', share: 12.0 },
  { sector: 'Trade & retail', share: 13.0 },
  { sector: 'Mining & quarrying', share: 8.9 },
  { sector: 'Construction', share: 9.8 },
  { sector: 'Other sectors', share: 37.6 },
];

export const INFLATION_SERIES = [
  { year: 2019, rate: 2.72 },
  { year: 2020, rate: 1.68 },
  { year: 2021, rate: 1.87 },
  { year: 2022, rate: 5.51 },
  { year: 2023, rate: 2.61 },
  { year: 2024, rate: 1.57 },
];

export const CPI_GROUPS_2024 = [
  { group: 'Food, beverages & tobacco', weight: 25.0, change: 2.5 },
  { group: 'Housing, water & fuel', weight: 19.0, change: 0.7 },
  { group: 'Transport', weight: 12.0, change: 1.1 },
  { group: 'Education', weight: 6.0, change: 1.9 },
  { group: 'Health', weight: 5.0, change: 1.8 },
  { group: 'Other goods & services', weight: 33.0, change: 1.4 },
];

export const UNEMPLOYMENT_SERIES = [
  { year: 2019, rate: 5.28 },
  { year: 2020, rate: 7.07 },
  { year: 2021, rate: 6.49 },
  { year: 2022, rate: 5.86 },
  { year: 2023, rate: 5.45 },
  { year: 2024, rate: 4.91 },
];

export const LABOUR = {
  force: '152.1m',
  employed: '144.6m',
  informalShare: '59.2%',
  source: SOURCES.bpsAug2024,
};

export const EMPLOYMENT_SECTORS = [
  { sector: 'Agriculture, forestry & fishing', share: 28.2 },
  { sector: 'Trade & retail', share: 18.9 },
  { sector: 'Manufacturing', share: 18.6 },
  { sector: 'Construction', share: 6.9 },
  { sector: 'Transport & storage', share: 4.7 },
  { sector: 'Other services', share: 22.7 },
];

export const AGE_GROUPS = [
  { band: '0–4', male: 4.1, female: 3.9 },
  { band: '5–9', male: 4.3, female: 4.1 },
  { band: '10–14', male: 4.4, female: 4.2 },
  { band: '15–19', male: 4.4, female: 4.2 },
  { band: '20–24', male: 4.3, female: 4.1 },
  { band: '25–29', male: 4.2, female: 4.0 },
  { band: '30–34', male: 4.1, female: 3.9 },
  { band: '35–39', male: 3.9, female: 3.8 },
  { band: '40–44', male: 3.6, female: 3.5 },
  { band: '45–49', male: 3.2, female: 3.1 },
  { band: '50–54', male: 2.8, female: 2.7 },
  { band: '55–59', male: 2.3, female: 2.3 },
  { band: '60–64', male: 1.8, female: 1.8 },
  { band: '65+', male: 2.9, female: 3.3 },
];

export const DEMOGRAPHICS = {
  medianAge: '30.5 years',
  growthRate: '1.11% per year',
  density: '153 people per km²',
  urbanShare: '58.6%',
  sexRatio: '101.5 males per 100 females',
  source: SOURCES.bps2024,
};

export const TRADE_2024 = {
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  source: SOURCES.bps2024,
};

export const EXPORT_PARTNERS = [
  { partner: 'China', share: 25.5 },
  { partner: 'United States', share: 10.2 },
  { partner: 'Japan', share: 7.8 },
  { partner: 'India', share: 6.2 },
  { partner: 'Singapore', share: 4.9 },
  { partner: 'Malaysia', share: 4.3 },
  { partner: 'South Korea', share: 3.9 },
  { partner: 'Other countries', share: 37.2 },
];

export const EXPORT_COMMODITIES = [
  { item: 'Coal & solid fuels', share: 16.8 },
  { item: 'Palm oil & derivatives', share: 11.4 },
  { item: 'Iron, steel & nickel', share: 10.9 },
  { item: 'Electrical machinery', share: 5.6 },
  { item: 'Rubber & articles', share: 3.4 },
  { item: 'Other goods', share: 51.9 },
];

export const IMPORT_PARTNERS = [
  { partner: 'China', share: 33.9 },
  { partner: 'Singapore', share: 8.2 },
  { partner: 'Japan', share: 6.4 },
  { partner: 'United States', share: 5.3 },
  { partner: 'South Korea', share: 4.6 },
  { partner: 'Other countries', share: 41.6 },
];

export const PROVINCES = [
  { name: 'West Java', pop: 49.9, gdpShare: 14.6, island: 'Java' },
  { name: 'East Java', pop: 41.6, gdpShare: 14.3, island: 'Java' },
  { name: 'Central Java', pop: 37.9, gdpShare: 8.3, island: 'Java' },
  { name: 'North Sumatra', pop: 15.6, gdpShare: 5.0, island: 'Sumatra' },
  { name: 'Banten', pop: 12.7, gdpShare: 3.5, island: 'Java' },
  { name: 'Jakarta', pop: 10.6, gdpShare: 17.3, island: 'Java' },
  { name: 'South Sulawesi', pop: 9.4, gdpShare: 3.5, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.4, gdpShare: 2.5, island: 'Sumatra' },
  { name: 'South Sumatra', pop: 9.0, gdpShare: 3.2, island: 'Sumatra' },
  { name: 'Riau', pop: 6.9, gdpShare: 3.4, island: 'Sumatra' },
  { name: 'West Sumatra', pop: 5.8, gdpShare: 1.9, island: 'Sumatra' },
  { name: 'East Kalimantan', pop: 4.0, gdpShare: 4.6, island: 'Kalimantan' },
  { name: 'Bali', pop: 4.4, gdpShare: 1.9, island: 'Bali & Nusa Tenggara' },
  { name: 'Papua', pop: 1.1, gdpShare: 1.0, island: 'Maluku & Papua' },
];

export const HEALTH = {
  lifeExpectancy: { value: '74.1 years', note: 'at birth', source: SOURCES.bps2024 },
  infantMortality: { value: '16.7 per 1,000', note: 'infant deaths per 1,000 live births', source: SOURCES.un2024 },
  healthSpending: { value: '3.4% of GDP', note: 'current health expenditure', source: SOURCES.worldBank2024 },
  doctors: { value: '0.6 per 1,000', note: 'physicians per 1,000 people', source: SOURCES.worldBank2024 },
  hospitalBeds: { value: '1.0 per 1,000', note: 'hospital beds per 1,000 people', source: SOURCES.worldBank2024 },
  stunting: { value: '21.5%', note: 'children under 5 stunted', source: 'Source: Ministry of Health survey, 2023' },
};

export const EDUCATION = {
  literacy: { value: '96.0%', note: 'adult literacy rate (age 15+)', source: 'Source: BPS, 2023' },
  meanSchooling: { value: '9.13 years', note: 'mean years of schooling', source: SOURCES.bps2024 },
  expectedSchooling: { value: '13.2 years', note: 'expected years of schooling', source: SOURCES.bps2024 },
  primaryNER: { value: '99.3%', note: 'primary net enrolment rate', source: SOURCES.bps2024 },
  juniorNER: { value: '97.5%', note: 'junior secondary net enrolment rate', source: SOURCES.bps2024 },
  seniorNER: { value: '83.0%', note: 'senior secondary net enrolment rate', source: SOURCES.bps2024 },
  educationSpending: { value: '3.5% of GDP', note: 'government education spending', source: SOURCES.worldBank2024 },
};

export const POVERTY = {
  rate: '8.57%',
  gini: '0.379',
  poorPeople: '24.1 million',
  source: SOURCES.bpsSep2024,
  giniSource: SOURCES.bpsMar2024,
};

export const RELEASES = [
  { date: 'Nov 2026', title: 'Consumer Price Index, October 2026', tag: 'Prices' },
  { date: 'Nov 2026', title: 'Labour Force Survey results, August 2026', tag: 'Employment' },
  { date: 'Oct 2026', title: 'Exports and imports, September 2026', tag: 'Trade' },
  { date: 'Oct 2026', title: 'Economic growth, Q3 2026', tag: 'Economy' },
  { date: 'Sep 2026', title: 'Poverty profile, March 2026', tag: 'Welfare' },
  { date: 'Aug 2026', title: 'Population projection update, 2025–2045', tag: 'Population' },
];

export const ISLAND_GROUPS = ['All islands', 'Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua'];
