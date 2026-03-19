// ============================================================
// Network Cable Tools & IT Hardware Tools Database
// Crimpers, testers, punch-down tools, cable management, etc.
// ============================================================

import type { LocalProduct } from './products-unv'

export const TOOLS_PRODUCTS: LocalProduct[] = [

  // ══════════════════════════════════════════════════════════
  // CABLE CRIMPING TOOLS
  // ══════════════════════════════════════════════════════════
  {
    model: 'RJ45-CRIMPER-PRO',
    name:  'RJ45 / RJ11 Cable Crimping Tool',
    description: 'Professional crimping tool for RJ45 (Cat5e/Cat6) and RJ11 connectors, ratchet mechanism',
    category: 'Tool - Crimper',
    brand: 'Generic',
    keywords: ['crimper', 'rj45', 'rj11', 'cat5', 'cat6', 'network cable', 'crimping tool'],
  },
  {
    model: 'CRIMPER-3IN1',
    name:  '3-in-1 Network Crimping Tool',
    description: '3-in-1 crimper, wire stripper, and cutter for RJ45/RJ12/RJ11',
    category: 'Tool - Crimper',
    brand: 'Generic',
    keywords: ['crimper', '3in1', 'stripper', 'cutter', 'rj45', 'rj12', 'rj11'],
  },
  {
    model: 'CRIMPER-CAT6A',
    name:  'Cat6A / Cat7 Heavy Duty Crimping Tool',
    description: 'Heavy duty ratchet crimper for Cat6A, Cat7, shielded STP connectors',
    category: 'Tool - Crimper',
    brand: 'Generic',
    keywords: ['crimper', 'cat6a', 'cat7', 'stp', 'shielded', 'heavy duty'],
  },

  // ══════════════════════════════════════════════════════════
  // CABLE TESTERS
  // ══════════════════════════════════════════════════════════
  {
    model: 'TESTER-RJ45-BASIC',
    name:  'RJ45 Network Cable Tester (Basic)',
    description: 'Basic RJ45 cable tester, tests continuity and wiring order for Cat5/Cat6',
    category: 'Tool - Cable Tester',
    brand: 'Generic',
    keywords: ['cable tester', 'rj45', 'network', 'continuity', 'cat5', 'cat6'],
  },
  {
    model: 'TESTER-RJ45-PRO',
    name:  'RJ45 Network Cable Tester Pro',
    description: 'Pro cable tester with remote unit, tests RJ45/RJ11/BNC/USB, detects open/short/crossed pairs',
    category: 'Tool - Cable Tester',
    brand: 'Generic',
    keywords: ['cable tester', 'rj45', 'rj11', 'bnc', 'remote', 'pro', 'short', 'open'],
  },
  {
    model: 'TESTER-POE-CHECK',
    name:  'PoE Voltage & Current Tester',
    description: 'Tests PoE voltage, current and wattage on active network ports, 802.3af/at/bt',
    category: 'Tool - PoE Tester',
    brand: 'Generic',
    keywords: ['poe tester', 'voltage', 'current', 'wattage', '802.3af', '802.3at', 'poe checker'],
  },
  {
    model: 'TESTER-CCTV-5IN1',
    name:  'CCTV Camera Tester 5-in-1',
    description: '5-inch IPS display, tests IP/HDCVI/TVI/AHD/Analog cameras, PoE power output, PTZ control',
    category: 'Tool - CCTV Tester',
    brand: 'Generic',
    keywords: ['cctv tester', 'ip camera', 'ptz', 'poe', 'hdcvi', 'tvi', 'ahd', 'analog', '5 inch'],
  },
  {
    model: 'TESTER-OPTICAL-VFL',
    name:  'Visual Fault Locator (VFL) Fiber Tester',
    description: 'Red laser VFL for fiber optic cable fault detection, 10mW, 650nm, 5km range',
    category: 'Tool - Fiber Tester',
    brand: 'Generic',
    keywords: ['vfl', 'fiber', 'fiber optic', 'fault locator', 'laser', 'red laser', '650nm'],
  },
  {
    model: 'TESTER-OPM',
    name:  'Optical Power Meter (OPM)',
    description: 'Optical power meter for fiber optic testing, -50 to +26dBm, SC/FC/ST adapter',
    category: 'Tool - Fiber Tester',
    brand: 'Generic',
    keywords: ['optical power meter', 'opm', 'fiber', 'dbm', 'sc', 'fc', 'st'],
  },

  // ══════════════════════════════════════════════════════════
  // PUNCH-DOWN TOOLS
  // ══════════════════════════════════════════════════════════
  {
    model: 'PUNCHDOWN-110-TOOL',
    name:  '110 Punch Down Tool',
    description: 'Impact punch down tool for 110 patch panels and keystone jacks, with blade',
    category: 'Tool - Punch Down',
    brand: 'Generic',
    keywords: ['punch down', '110', 'patch panel', 'keystone', 'impact', 'blade'],
  },
  {
    model: 'PUNCHDOWN-66-TOOL',
    name:  '66 Punch Down Tool',
    description: 'Punch down tool for 66-type blocks, telephone wiring',
    category: 'Tool - Punch Down',
    brand: 'Generic',
    keywords: ['punch down', '66', 'telephone', 'block', 'wiring'],
  },
  {
    model: 'PUNCHDOWN-DUAL',
    name:  'Dual Blade Punch Down Tool (110 & 66)',
    description: 'Dual blade punch down tool, switchable 110/66 blade, ergonomic handle',
    category: 'Tool - Punch Down',
    brand: 'Generic',
    keywords: ['punch down', 'dual blade', '110', '66', 'switchable'],
  },

  // ══════════════════════════════════════════════════════════
  // CABLE STRIPPERS & CUTTERS
  // ══════════════════════════════════════════════════════════
  {
    model: 'STRIPPER-UTP-ROUND',
    name:  'UTP/STP Cable Stripper',
    description: 'Rotary cable jacket stripper for Cat5e/Cat6/Cat6A UTP and STP cables',
    category: 'Tool - Cable Stripper',
    brand: 'Generic',
    keywords: ['cable stripper', 'utp', 'stp', 'cat6', 'jacket', 'rotary'],
  },
  {
    model: 'CUTTER-CABLE-HEAVY',
    name:  'Heavy Duty Cable Cutter',
    description: 'Heavy duty cable cutter for cutting Cat5e/Cat6/coax/fiber cable bundles cleanly',
    category: 'Tool - Cable Cutter',
    brand: 'Generic',
    keywords: ['cable cutter', 'heavy duty', 'cat6', 'coax', 'fiber'],
  },
  {
    model: 'STRIPPER-COAX',
    name:  'Coaxial Cable Stripper',
    description: '3-in-1 coax cable stripper for RG6/RG59, strips jacket, shield and dielectric',
    category: 'Tool - Cable Stripper',
    brand: 'Generic',
    keywords: ['coax stripper', 'rg6', 'rg59', 'coaxial', 'cctv cable'],
  },
  {
    model: 'CRIMPER-COAX-BNC',
    name:  'BNC Coaxial Crimping Tool',
    description: 'Ratchet crimper for BNC RG59/RG6 compression connectors, CCTV use',
    category: 'Tool - Crimper',
    brand: 'Generic',
    keywords: ['crimper', 'bnc', 'coax', 'rg59', 'rg6', 'compression', 'cctv'],
  },

  // ══════════════════════════════════════════════════════════
  // CABLE MANAGEMENT TOOLS
  // ══════════════════════════════════════════════════════════
  {
    model: 'TOOL-FISH-TAPE-30M',
    name:  'Fish Tape / Cable Puller 30m',
    description: 'Steel fish tape 30m for pulling cables through conduits and walls',
    category: 'Tool - Cable Management',
    brand: 'Generic',
    keywords: ['fish tape', 'cable puller', '30m', 'conduit', 'wall'],
  },
  {
    model: 'TOOL-FISH-TAPE-15M',
    name:  'Fish Tape / Cable Puller 15m',
    description: 'Steel fish tape 15m for short cable runs through conduits',
    category: 'Tool - Cable Management',
    brand: 'Generic',
    keywords: ['fish tape', 'cable puller', '15m', 'conduit'],
  },
  {
    model: 'TOOL-CABLE-TIES-BAG',
    name:  'Cable Ties / Zip Ties Pack (100pcs)',
    description: 'Nylon cable ties 200mm x 3.6mm, pack of 100, for cable bundling and management',
    category: 'Tool - Cable Management',
    brand: 'Generic',
    keywords: ['cable ties', 'zip ties', 'nylon', '100pcs', 'cable management'],
  },
  {
    model: 'TOOL-VELCRO-TIES',
    name:  'Velcro Cable Ties Pack (20pcs)',
    description: 'Reusable velcro cable straps for rack and patch panel cable management',
    category: 'Tool - Cable Management',
    brand: 'Generic',
    keywords: ['velcro', 'cable ties', 'reusable', 'rack', 'patch panel'],
  },

  // ══════════════════════════════════════════════════════════
  // CONNECTORS & CONSUMABLES
  // ══════════════════════════════════════════════════════════
  {
    model: 'CONN-RJ45-CAT6-100',
    name:  'RJ45 Cat6 Connectors (100pcs)',
    description: 'RJ45 8P8C Cat6 pass-through connectors, pack of 100, for field termination',
    category: 'Consumable - Connector',
    brand: 'Generic',
    keywords: ['rj45', 'connector', 'cat6', '100pcs', 'pass through', '8p8c'],
  },
  {
    model: 'CONN-RJ45-CAT5E-100',
    name:  'RJ45 Cat5e Connectors (100pcs)',
    description: 'RJ45 8P8C Cat5e connectors, pack of 100',
    category: 'Consumable - Connector',
    brand: 'Generic',
    keywords: ['rj45', 'connector', 'cat5e', '100pcs'],
  },
  {
    model: 'CONN-BNC-COMPRESSION-50',
    name:  'BNC Compression Connectors RG59 (50pcs)',
    description: 'BNC compression connectors for RG59 coaxial cable, pack of 50, for CCTV',
    category: 'Consumable - Connector',
    brand: 'Generic',
    keywords: ['bnc', 'compression', 'rg59', '50pcs', 'coax', 'cctv'],
  },
  {
    model: 'CONN-BNC-RG6-50',
    name:  'BNC Compression Connectors RG6 (50pcs)',
    description: 'BNC compression connectors for RG6 coaxial cable, pack of 50',
    category: 'Consumable - Connector',
    brand: 'Generic',
    keywords: ['bnc', 'rg6', 'compression', '50pcs', 'connector'],
  },
  {
    model: 'KEYSTONE-CAT6-JACK',
    name:  'Cat6 Keystone Jack (White)',
    description: 'Cat6 180° keystone jack, T568A/B compatible, for wall plates and patch panels',
    category: 'Consumable - Keystone',
    brand: 'Generic',
    keywords: ['keystone', 'cat6', 'jack', 'wall plate', 'patch panel', 't568'],
  },
  {
    model: 'KEYSTONE-CAT6-JACK-BLK',
    name:  'Cat6 Keystone Jack (Black)',
    description: 'Cat6 180° keystone jack, T568A/B compatible, black color',
    category: 'Consumable - Keystone',
    brand: 'Generic',
    keywords: ['keystone', 'cat6', 'jack', 'black', 'wall plate'],
  },

  // ══════════════════════════════════════════════════════════
  // INSTALLATION TOOLS
  // ══════════════════════════════════════════════════════════
  {
    model: 'TOOL-DRILL-BIT-SET',
    name:  'Masonry Drill Bit Set for Camera Installation',
    description: 'SDS drill bit set 6/8/10mm for concrete wall camera mounting',
    category: 'Tool - Drill',
    brand: 'Generic',
    keywords: ['drill bit', 'masonry', 'concrete', 'sds', 'camera installation', '6mm', '8mm', '10mm'],
  },
  {
    model: 'TOOL-RAWLBOLT-50',
    name:  'Rawl Bolts / Wall Anchors Pack (50pcs)',
    description: 'Expansion wall anchors M6, pack of 50, for camera bracket installation on concrete',
    category: 'Consumable - Fastener',
    brand: 'Generic',
    keywords: ['rawl bolt', 'wall anchor', 'expansion', 'm6', 'concrete', 'camera bracket'],
  },
  {
    model: 'TOOL-SCREWDRIVER-SET',
    name:  'Precision Screwdriver Set (Network & CCTV)',
    description: '12-piece precision screwdriver set, PH0/PH1/PH2, flat, torx for network/CCTV work',
    category: 'Tool - Screwdriver',
    brand: 'Generic',
    keywords: ['screwdriver', 'precision', 'ph0', 'ph1', 'ph2', 'torx', 'network', 'cctv'],
  },
  {
    model: 'TOOL-LABEL-MAKER',
    name:  'Cable Label Maker',
    description: 'Portable label maker for cable and port labeling, compatible with 6/9/12mm tape',
    category: 'Tool - Labeling',
    brand: 'Generic',
    keywords: ['label maker', 'cable label', 'port label', '6mm', '9mm', '12mm', 'tape'],
  },
  {
    model: 'TOOL-TONER-PROBE',
    name:  'Network Cable Toner & Probe Kit',
    description: 'Toner and inductive probe kit for tracing and identifying cables in walls/ceilings',
    category: 'Tool - Cable Tracer',
    brand: 'Generic',
    keywords: ['toner', 'probe', 'cable tracer', 'identifier', 'inductive', 'wall', 'ceiling'],
  },
]

export const TOOLS_MODEL_PREFIXES = [
  'RJ45-', 'CRIMPER-', 'TESTER-', 'PUNCHDOWN-', 'STRIPPER-',
  'CUTTER-', 'TOOL-', 'CONN-', 'KEYSTONE-',
]
