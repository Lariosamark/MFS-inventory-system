// ============================================================
// Ruijie Networks Product Database
// Covers: Switches, Routers, WiFi APs, Firewalls, PoE, etc.
// ============================================================

import type { LocalProduct } from './products-unv'

export const RUIJIE_PRODUCTS: LocalProduct[] = [

  // ── Managed Switches ─────────────────────────────────────────────────────
  {
    model: 'RG-S1920GT-24GT4SFP-P',
    name:  'Ruijie 24-Port Gigabit PoE+ Smart Switch',
    description: '24x GE PoE+, 4x SFP, 370W total PoE, L2 managed, fanless',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', '24port', 'gigabit', 'poe', 'managed', 'sfp'],
  },
  {
    model: 'RG-S1920GT-48GT4SFP-P',
    name:  'Ruijie 48-Port Gigabit PoE+ Smart Switch',
    description: '48x GE PoE+, 4x SFP, 740W total PoE, L2 managed',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', '48port', 'gigabit', 'poe', 'managed'],
  },
  {
    model: 'RG-S5750C-24GT4XS',
    name:  'Ruijie 24-Port Gigabit L3 Core Switch',
    description: '24x GE, 4x 10G SFP+, L3 routing, OSPF/BGP, stackable',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', 'l3', 'core', '24port', '10g', 'sfp+', 'stackable'],
  },
  {
    model: 'RG-S5750C-48GT4XS',
    name:  'Ruijie 48-Port Gigabit L3 Core Switch',
    description: '48x GE, 4x 10G SFP+, L3 full-featured, stackable',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', 'l3', '48port', 'core', '10g'],
  },
  {
    model: 'RG-S6000C-24XS4VS',
    name:  'Ruijie 24-Port 10G Data Center Switch',
    description: '24x 10G SFP+, 4x 40G QSFP+, L3, VXLAN, data center',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', 'datacenter', '10g', '40g', 'qsfp', 'vxlan'],
  },
  {
    model: 'RG-NBS3200-24GT4SFP-P',
    name:  'Ruijie Cloud-Managed 24-Port PoE Switch',
    description: '24x GE PoE+, 4x SFP, 370W, Ruijie Cloud managed, Reyee',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', 'cloud', 'reyee', '24port', 'poe', 'managed'],
  },
  {
    model: 'RG-NBS3200-48GT4SFP-P',
    name:  'Ruijie Cloud-Managed 48-Port PoE Switch',
    description: '48x GE PoE+, 4x SFP, 740W, Reyee Cloud managed',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', 'cloud', 'reyee', '48port', 'poe'],
  },
  {
    model: 'RG-ES205GC',
    name:  'Ruijie 5-Port Gigabit Unmanaged Switch',
    description: '5x GE, plug-and-play, desktop, fanless, compact',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', '5port', 'unmanaged', 'desktop', 'small'],
  },
  {
    model: 'RG-ES208GC',
    name:  'Ruijie 8-Port Gigabit Unmanaged Switch',
    description: '8x GE, plug-and-play, desktop, fanless',
    category: 'Switch',
    brand: 'Ruijie',
    keywords: ['switch', '8port', 'unmanaged', 'desktop'],
  },

  // ── Wireless Access Points ────────────────────────────────────────────────
  {
    model: 'RG-AP180',
    name:  'Ruijie Indoor Dual-Band Wi-Fi 6 Access Point',
    description: 'Wi-Fi 6 (802.11ax), 2.4G+5G, 1775Mbps, PoE, ceiling mount',
    category: 'Access Point',
    brand: 'Ruijie',
    keywords: ['wifi', 'wifi6', 'ap', 'indoor', 'dual band', '802.11ax'],
  },
  {
    model: 'RG-AP120-L',
    name:  'Ruijie Indoor Wall-Plate Wi-Fi 5 Access Point',
    description: 'Wi-Fi 5 (802.11ac), dual-band, 1267Mbps, 3x LAN ports, PoE',
    category: 'Access Point',
    brand: 'Ruijie',
    keywords: ['wifi', 'wifi5', 'wall plate', 'ap', '802.11ac'],
  },
  {
    model: 'RG-AP820-L(V3)',
    name:  'Ruijie Outdoor Dual-Band Wi-Fi 6 Access Point',
    description: 'Wi-Fi 6, 2.4G+5G, IP67, 1800Mbps, PoE, directional antenna',
    category: 'Access Point',
    brand: 'Ruijie',
    keywords: ['wifi', 'wifi6', 'outdoor', 'ip67', 'waterproof', 'ap'],
  },
  {
    model: 'RG-AP850-I',
    name:  'Ruijie Indoor Tri-Band Wi-Fi 6E Access Point',
    description: 'Wi-Fi 6E, 2.4G+5G+6GHz, 5400Mbps, ceiling mount, IoT',
    category: 'Access Point',
    brand: 'Ruijie',
    keywords: ['wifi6e', 'triband', 'ap', 'indoor', '6ghz', 'iot'],
  },

  // ── Routers ───────────────────────────────────────────────────────────────
  {
    model: 'RG-EG105G',
    name:  'Ruijie 5-Port Gigabit Cloud-Managed Router',
    description: '1x WAN + 4x LAN GE, VPN, load balancing, Reyee Cloud, SMB',
    category: 'Router',
    brand: 'Ruijie',
    keywords: ['router', '5port', 'gigabit', 'vpn', 'cloud', 'reyee', 'smb'],
  },
  {
    model: 'RG-EG105G-P',
    name:  'Ruijie 5-Port Gigabit PoE Cloud Router',
    description: '1x WAN + 4x PoE LAN GE, 54W PoE, VPN, Reyee Cloud',
    category: 'Router',
    brand: 'Ruijie',
    keywords: ['router', '5port', 'poe', 'cloud', 'reyee', 'vpn'],
  },
  {
    model: 'RG-EG205G',
    name:  'Ruijie 5-Port Gigabit Enterprise Router',
    description: '2x WAN + 3x LAN GE, dual WAN load balance, IPSec VPN',
    category: 'Router',
    brand: 'Ruijie',
    keywords: ['router', 'dual wan', 'enterprise', 'vpn', 'ipsec'],
  },
  {
    model: 'RG-NBR1000G',
    name:  'Ruijie Mid-Range Enterprise Router',
    description: '4x GE WAN, 8x GE LAN, 500Mbps, SSL/IPSec VPN, UTM',
    category: 'Router',
    brand: 'Ruijie',
    keywords: ['router', 'enterprise', 'utm', 'vpn', 'ssl', 'mid-range'],
  },
  {
    model: 'RG-NBR3000G',
    name:  'Ruijie High-Performance Enterprise Router',
    description: '8x GE, 2x SFP, 1Gbps throughput, IPSec/SSL VPN, UTM',
    category: 'Router',
    brand: 'Ruijie',
    keywords: ['router', 'enterprise', 'high performance', 'utm', '1gbps'],
  },

  // ── Firewalls ─────────────────────────────────────────────────────────────
  {
    model: 'RG-WALL1600-S',
    name:  'Ruijie Next-Generation Firewall',
    description: '2Gbps firewall throughput, IPS/AV/URL, 8x GE, HA support',
    category: 'Firewall',
    brand: 'Ruijie',
    keywords: ['firewall', 'ngfw', 'ips', 'utm', 'security', 'ha'],
  },
  {
    model: 'RG-WALL1600-E',
    name:  'Ruijie Enterprise Next-Gen Firewall',
    description: '5Gbps throughput, deep inspection, SSL VPN, 4x GE + 4x SFP',
    category: 'Firewall',
    brand: 'Ruijie',
    keywords: ['firewall', 'ngfw', 'enterprise', '5gbps', 'ssl vpn'],
  },

  // ── Wireless Controllers ──────────────────────────────────────────────────
  {
    model: 'RG-WS6008',
    name:  'Ruijie Wireless LAN Controller',
    description: 'Manages up to 128 APs, 8x GE, 2x SFP, centralized management',
    category: 'Wireless Controller',
    brand: 'Ruijie',
    keywords: ['controller', 'wlan', 'wireless', 'ac', '128ap'],
  },

  // ── PoE Injectors & Power ─────────────────────────────────────────────────
  {
    model: 'RG-E-120(GE)',
    name:  'Ruijie Gigabit PoE Injector',
    description: '1x GE PoE output, 802.3at/af, 30W, plug-and-play',
    category: 'PoE Injector',
    brand: 'Ruijie',
    keywords: ['poe', 'injector', 'gigabit', '30w', '802.3at'],
  },

  // ── Transceivers & Modules ────────────────────────────────────────────────
  {
    model: 'XG-SFP-LX-SM1310',
    name:  'Ruijie 10G SFP+ Single-Mode Transceiver',
    description: '10GBase-LR, SM, 1310nm, 10km, LC connector',
    category: 'Transceiver',
    brand: 'Ruijie',
    keywords: ['sfp+', '10g', 'single mode', 'transceiver', 'fiber', '10km'],
  },
  {
    model: 'GE-SFP-SX-MM850',
    name:  'Ruijie 1G SFP Multi-Mode Transceiver',
    description: '1000Base-SX, MM, 850nm, 550m, LC connector',
    category: 'Transceiver',
    brand: 'Ruijie',
    keywords: ['sfp', '1g', 'multimode', 'transceiver', 'fiber', '550m'],
  },

  // ══════════════════════════════════════════════════════════
  // RUIJIE MOUNTING & ACCESSORIES
  // ══════════════════════════════════════════════════════════
  {
    model: 'RG-AP-MT01',
    name:  'Ruijie AP Ceiling Mount Kit',
    description: 'Ceiling mount bracket kit for indoor access points, includes screws',
    category: 'Accessory - AP Mount',
    brand: 'Ruijie',
    keywords: ['mount', 'bracket', 'ceiling', 'access point', 'ap', 'indoor'],
  },
  {
    model: 'RG-AP-MT02',
    name:  'Ruijie AP Wall Mount Kit',
    description: 'Wall mount bracket kit for indoor access points',
    category: 'Accessory - AP Mount',
    brand: 'Ruijie',
    keywords: ['mount', 'bracket', 'wall', 'access point', 'ap'],
  },
  {
    model: 'RG-AP-MT03',
    name:  'Ruijie AP Pole Mount Kit',
    description: 'Outdoor pole mount kit for Ruijie outdoor access points, stainless steel straps',
    category: 'Accessory - AP Mount',
    brand: 'Ruijie',
    keywords: ['mount', 'pole', 'outdoor', 'ap', 'stainless'],
  },
]

export const RUIJIE_MODEL_PREFIXES = [
  'RG-', 'XG-', 'GE-',
]
