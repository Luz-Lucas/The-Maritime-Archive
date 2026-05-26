export const archiveContent = {
  hero: {
    title: 'The Maritime Archive',
    subtitle: 'Expedition Chronicles & Industrial Harbor Records',
    description: 'A documentary collection of merchant fleets, dockside observations, and the iron age of sea commerce.',
    metadata: [
      { label: 'Archive Year', value: '1847–1921' },
      { label: 'Specimen Count', value: '2847' },
      { label: 'Catalog', value: 'MAR-HIST-001' },
    ],
  },

  maritimeDossier: {
    title: 'The Fleet Registry',
    heading: 'Merchant Vessels & Trade Routes',
    description: 'A selection from the harbor master\'s ledger, detailing departure logs and route observations across the Atlantic basin.',
    annotations: [
      {
        id: 'CAT-001',
        title: 'The Northbound Fleet',
        date: 'October 1889',
        note: 'Brigantine-class merchant carriers en route to Baltic ports. Crew manifests and provisioning records on file.',
        coordinates: '54°N, 12°W',
      },
      {
        id: 'CAT-002',
        title: 'Storm Season Archive',
        date: 'November 1891',
        note: 'Documenting weather patterns affecting transatlantic crossings during peak shipping season.',
        coordinates: '50°N, 15°W',
      },
      {
        id: 'CAT-003',
        title: 'Port Authority Marks',
        date: 'August 1885',
        note: 'Customs and harbor inspection notations. Registry stamps and insurance endorsements.',
        coordinates: '51°N, 3°E',
      },
    ],
  },

  industrialHorizon: {
    title: 'Industrial Horizon',
    heading: 'Smoke, Steam & Steel',
    description: 'Harbor vistas during the peak of coal-fired commerce. Smoke-laden skies, rope-rigged wharves, and the machinery of global trade.',
    events: [
      { year: 1875, title: 'First Steam-Powered Cargo Vessel', detail: 'Marked the beginning of the transition.' },
      { year: 1891, title: 'Harbor Expansion Initiative', detail: 'Port facilities doubled in capacity and depth.' },
      { year: 1903, title: 'Peak Shipping Traffic', detail: 'Record numbers of vessels and crew in a single season.' },
      { year: 1915, title: 'War Production Surge', detail: 'Military supply lines and armament transport dominate.' },
    ],
  },

  vesselStudies: {
    title: 'Vessel Studies',
    heading: 'Specimen Registry & Technical Observations',
    description: 'Archival sketches and specifications from the maritime engineering records.',
    vessels: [
      {
        id: 'VESSEL-001',
        name: 'HMS Endeavor',
        type: 'Barque-Rigged Merchant Ship',
        tonnage: 1847,
        launched: 1864,
        notes: 'Full-rigged merchantman. Copper-sheathed hull, reinforced for heavy cargo. Originally built for spice trade.',
        captainLog: 'Steady performer across 40+ Atlantic crossings.',
      },
      {
        id: 'VESSEL-002',
        name: 'S.S. Prometheus',
        type: 'Early Steam-Cargo Hybrid',
        tonnage: 2104,
        launched: 1887,
        notes: 'Auxiliary steam engines. Twin funnels. Transition design between sail and steam eras.',
        captainLog: 'Reliable, though coal consumption remains high in adverse conditions.',
      },
      {
        id: 'VESSEL-003',
        name: 'M.V. Cassandra',
        type: 'Steel-Hulled Steamship',
        tonnage: 3421,
        launched: 1905,
        notes: 'Modern triple-expansion engines. Steel hull, welded and riveted. Refrigerated holds for perishables.',
        captainLog: 'Superior speed and cargo capacity. Sets new efficiency standards.',
      },
      {
        id: 'VESSEL-004',
        name: 'HMS Atlas',
        type: 'Survey Frigate',
        tonnage: 1204,
        launched: 1878,
        notes: 'Multi-purpose naval research vessel. Equipped with charting instruments and specimen storage.',
        captainLog: 'Primary documentation vessel for coastal mapping expeditions.',
      },
    ],
  },

  observationAndCartography: {
    title: 'Observation & Cartography',
    heading: 'Charts, Routes & Instrumental Study',
    description: 'Maps of trade corridors, navigation instruments, and charted observations from centuries of maritime commerce.',
    coordinates: [
      { code: 'NAV-001', description: 'Primary Atlantic transit corridor (Dublin to New York)', bearing: '267°W' },
      { code: 'NAV-002', description: 'Northern ice-age route (seasonal, summer only)', bearing: '285°W' },
      { code: 'NAV-003', description: 'Mediterranean approach via Gibraltar', bearing: '185°S' },
      { code: 'NAV-004', description: 'Baltic approach via North Sea', bearing: '012°N' },
    ],
    instruments: [
      'Spyglass (18th century)',
      'Sextant with brass fittings',
      'Compass rose (magnetic declination corrected 1847)',
      'Chronometer (marine-grade, Harrison movement)',
      'Rope scale & dividers',
      'Nautical protractor (hand-engraved)',
    ],
  },

  closingFooter: {
    title: 'Archive Closure',
    description: 'These records represent decades of maritime history: the rhythm of tides, the mechanics of commerce, and human endeavor across vast waters.',
    curator: 'Dr. Helena Ashworth, Maritime Historian',
    archive: 'Maintained by the Institute of Atlantic Studies',
    references: [
      'Registry of the Port Authority, 1840–1925',
      'Captain\'s Logs, Merchant Fleet Archive',
      'Technical Specifications, Lloyd\'s Register',
      'Harbor Master Reports, Annual Compendium',
    ],
  },
};
