// ============================================================
// UNV (Uniview) Complete Product Database
// Cameras, NVRs, DVRs, PTZ, Access Control (UAC), PoE, etc.
// ============================================================

export interface LocalProduct {
  model:       string
  name:        string
  description: string
  category:    string
  brand:       string
  image_url?:  string
  barcodes?:   string[]
  keywords?:   string[]
}

export const UNV_PRODUCTS: LocalProduct[] = [

  // ══════════════════════════════════════════════════════════
  // FIXED BULLET CAMERAS
  // ══════════════════════════════════════════════════════════

  // EasyStar Bullet
  {
    model: 'IPC2221SE-DF40K-WL',
    name:  'UNV 2MP EasyStar Fixed Bullet Network Camera',
    description: '2MP, 4.0mm, Full-color, IP67, IK10, H.265, PoE, Built-in Mic, Smart IR 50m',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '2mp', 'easystar', 'fullcolor', 'wl', 'outdoor'],
  },
  {
    model: 'IPC2224SE-DF40K-WL',
    name:  'UNV 4MP EasyStar Fixed Bullet Network Camera',
    description: '4MP, 4.0mm, Full-color, IP67, H.265, PoE, Smart IR 50m',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '4mp', 'easystar', 'fullcolor'],
  },
  {
    model: 'IPC2228SE-DF40K-WL',
    name:  'UNV 8MP EasyStar Fixed Bullet Network Camera',
    description: '8MP 4K, 4.0mm, Full-color, IP67, H.265, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '8mp', '4k', 'easystar'],
  },
  {
    model: 'IPC2221SE-DF28K-WL',
    name:  'UNV 2MP EasyStar Fixed Bullet Camera 2.8mm',
    description: '2MP, 2.8mm, Full-color, IP67, H.265, PoE, Smart IR 50m',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '2mp', 'easystar', '2.8mm'],
  },
  {
    model: 'IPC2224SE-DF28K-WL',
    name:  'UNV 4MP EasyStar Fixed Bullet Camera 2.8mm',
    description: '4MP, 2.8mm, Full-color, IP67, H.265, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '4mp', 'easystar', '2.8mm'],
  },

  // LightHunter Bullet
  {
    model: 'IPC2221SE-DF40K-WL-E',
    name:  'UNV 2MP LightHunter Fixed Bullet Camera',
    description: '2MP, 4.0mm, LightHunter Full-color, IP67, H.265, PoE, 50m IR',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '2mp', 'lighthunter', 'fullcolor', 'outdoor'],
  },
  {
    model: 'IPC2224SE-DF40K-WL-E',
    name:  'UNV 4MP LightHunter Fixed Bullet Camera',
    description: '4MP, 4.0mm, LightHunter Full-color, IP67, H.265, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '4mp', 'lighthunter'],
  },
  {
    model: 'IPC2228SE-DF40K-WL-E',
    name:  'UNV 8MP LightHunter Fixed Bullet Camera',
    description: '8MP 4K, 4.0mm, LightHunter Full-color, IP67, H.265, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '8mp', '4k', 'lighthunter'],
  },

  // Pro Bullet
  {
    model: 'IPC2C22LB-SF28UM',
    name:  'UNV 2MP Pro Fixed Bullet Camera',
    description: '2MP, 2.8mm, Smart IR 60m, H.265, IP67, PoE, Built-in Mic',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '2mp', 'pro', 'smart ir', 'mic'],
  },
  {
    model: 'IPC2C24LB-SF28UM',
    name:  'UNV 4MP Pro Fixed Bullet Camera',
    description: '4MP, 2.8mm, Smart IR 60m, H.265, IP67, PoE, Built-in Mic',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '4mp', 'pro', 'smart ir'],
  },
  {
    model: 'IPC2C28LB-SF28UM',
    name:  'UNV 8MP Pro Fixed Bullet Camera',
    description: '8MP 4K, 2.8mm, Smart IR 60m, H.265, IP67, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '8mp', '4k', 'pro'],
  },
  {
    model: 'IPC2224SE-DF28K-WL-PL',
    name:  'UNV 4MP EasyStar Vandal Bullet Camera',
    description: '4MP, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Bullet',
    brand: 'UNV',
    keywords: ['bullet', '4mp', 'vandal', 'ik10'],
  },

  // ══════════════════════════════════════════════════════════
  // DOME / TURRET / EYEBALL CAMERAS
  // ══════════════════════════════════════════════════════════

  // EasyStar Eyeball / Turret
  {
    model: 'IPC3612SB-ADF28KM',
    name:  'UNV 2MP EasyStar Fixed Eyeball Camera',
    description: '2MP, 2.8mm, Built-in Mic, H.265, IP67, PoE, Smart IR 30m',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['eyeball', 'turret', '2mp', 'easystar', 'mic'],
  },
  {
    model: 'IPC3614SB-ADF28KM',
    name:  'UNV 4MP EasyStar Fixed Eyeball Camera',
    description: '4MP, 2.8mm, Built-in Mic, H.265, IP67, PoE, Smart IR 40m',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['eyeball', 'turret', '4mp', 'easystar'],
  },
  {
    model: 'IPC3618SB-ADF28KM',
    name:  'UNV 8MP EasyStar Fixed Eyeball Camera',
    description: '8MP 4K, 2.8mm, Built-in Mic, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['eyeball', 'turret', '8mp', '4k', 'easystar'],
  },
  {
    model: 'IPC3612SB-ADF40KM',
    name:  'UNV 2MP EasyStar Fixed Eyeball Camera 4mm',
    description: '2MP, 4.0mm, Built-in Mic, H.265, IP67, PoE, Smart IR 30m',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['eyeball', '2mp', 'easystar', '4mm'],
  },
  {
    model: 'IPC3614SB-ADF40KM',
    name:  'UNV 4MP EasyStar Fixed Eyeball Camera 4mm',
    description: '4MP, 4.0mm, Built-in Mic, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['eyeball', '4mp', '4mm'],
  },

  // LightHunter Turret
  {
    model: 'IPC3612LB-ADF28KM',
    name:  'UNV 2MP LightHunter Fixed Turret Camera',
    description: '2MP, 2.8mm, Full-color, Built-in Mic, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['turret', '2mp', 'lighthunter', 'fullcolor', 'mic'],
  },
  {
    model: 'IPC3614LB-ADF28KM',
    name:  'UNV 4MP LightHunter Fixed Turret Camera',
    description: '4MP, 2.8mm, Full-color, Built-in Mic, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['turret', '4mp', 'lighthunter'],
  },
  {
    model: 'IPC3618LB-ADF28KM',
    name:  'UNV 8MP LightHunter Fixed Turret Camera',
    description: '8MP 4K, 2.8mm, Full-color, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['turret', '8mp', '4k', 'lighthunter'],
  },
  {
    model: 'IPC3615SB-ADF28KM',
    name:  'UNV 5MP EasyStar Fixed Turret Camera',
    description: '5MP, 2.8mm, Built-in Mic, H.265, IP67, Smart IR 40m, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['turret', '5mp', 'easystar'],
  },
  {
    model: 'IPC3615LB-ADF28KM',
    name:  'UNV 5MP LightHunter Fixed Turret Camera',
    description: '5MP, 2.8mm, Full-color, Built-in Mic, H.265, IP67, PoE',
    category: 'IP Camera - Turret',
    brand: 'UNV',
    keywords: ['turret', '5mp', 'lighthunter'],
  },

  // Vandal-Resistant Dome
  {
    model: 'IPC3221ER3-DUPF28M',
    name:  'UNV 2MP Vandal-Resistant Fixed Dome Camera',
    description: '2MP, 2.8mm, IK10, IP67, H.265, Smart IR 30m, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '2mp', 'vandal', 'ik10', 'ip67'],
  },
  {
    model: 'IPC3224ER3-DUPF28M',
    name:  'UNV 4MP Vandal-Resistant Fixed Dome Camera',
    description: '4MP, 2.8mm, IK10, IP67, H.265, Smart IR 40m, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '4mp', 'vandal', 'ik10'],
  },
  {
    model: 'IPC3228ER3-DUPF28M',
    name:  'UNV 8MP Vandal-Resistant Fixed Dome Camera',
    description: '8MP 4K, 2.8mm, IK10, IP67, H.265, Smart IR 50m, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '8mp', '4k', 'vandal', 'ik10'],
  },
  {
    model: 'IPC3221ER3-DUPF40M',
    name:  'UNV 2MP Vandal-Resistant Fixed Dome Camera 4mm',
    description: '2MP, 4.0mm, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '2mp', 'vandal', '4mm'],
  },
  {
    model: 'IPC3224ER3-DUPF40M',
    name:  'UNV 4MP Vandal-Resistant Fixed Dome Camera 4mm',
    description: '4MP, 4.0mm, IK10, IP67, H.265, Smart IR 40m, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '4mp', 'vandal', '4mm'],
  },
  {
    model: 'IPC3221LB-ADF28KM',
    name:  'UNV 2MP LightHunter Vandal Dome Camera',
    description: '2MP, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '2mp', 'lighthunter', 'vandal', 'fullcolor'],
  },
  {
    model: 'IPC3224LB-ADF28KM',
    name:  'UNV 4MP LightHunter Vandal Dome Camera',
    description: '4MP, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '4mp', 'lighthunter', 'vandal'],
  },
  {
    model: 'IPC3228LB-ADF28KM',
    name:  'UNV 8MP LightHunter Vandal Dome Camera',
    description: '8MP 4K, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '8mp', '4k', 'lighthunter', 'vandal'],
  },
  {
    model: 'IPC3221SE-DF28K-WL',
    name:  'UNV 2MP EasyStar Vandal Dome Camera',
    description: '2MP, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '2mp', 'easystar', 'vandal', 'fullcolor'],
  },
  {
    model: 'IPC3224SE-DF28K-WL',
    name:  'UNV 4MP EasyStar Vandal Dome Camera',
    description: '4MP, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '4mp', 'easystar', 'vandal'],
  },
  {
    model: 'IPC3228SE-DF28K-WL',
    name:  'UNV 8MP EasyStar Vandal Dome Camera',
    description: '8MP 4K, 2.8mm, Full-color, IK10, IP67, H.265, PoE',
    category: 'IP Camera - Dome',
    brand: 'UNV',
    keywords: ['dome', '8mp', '4k', 'easystar', 'vandal'],
  },

  // ══════════════════════════════════════════════════════════
  // FISHEYE / PANORAMIC CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'IPC81212SE-DF',
    name:  'UNV 12MP Fisheye Network Camera',
    description: '12MP, 1.68mm fisheye, 360° panoramic, H.265, IP67, PoE',
    category: 'IP Camera - Fisheye',
    brand: 'UNV',
    keywords: ['fisheye', '12mp', '360', 'panoramic', 'omnidirectional'],
  },
  {
    model: 'IPC81616SE-DF',
    name:  'UNV 16MP Fisheye Network Camera',
    description: '16MP, 1.68mm fisheye, 360° panoramic, H.265, IP67, PoE+',
    category: 'IP Camera - Fisheye',
    brand: 'UNV',
    keywords: ['fisheye', '16mp', '360', 'panoramic'],
  },
  {
    model: 'IPC871-APNZ30',
    name:  'UNV 4K Multisensor Panoramic Camera',
    description: '4x8MP, 180° panoramic view, H.265, IP67, PoE+',
    category: 'IP Camera - Panoramic',
    brand: 'UNV',
    keywords: ['panoramic', '4k', 'multisensor', '180', 'wide angle'],
  },

  // ══════════════════════════════════════════════════════════
  // PTZ CAMERAS
  // ══════════════════════════════════════════════════════════

  // Mini PTZ
  {
    model: 'IPC6412LR-X5UPW',
    name:  'UNV 2MP LightHunter 5x Mini PTZ Camera',
    description: '2MP, 5x Optical Zoom, Full-color, H.265, IP66, PoE, Indoor/Outdoor',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '2mp', '5x', 'mini', 'lighthunter'],
  },
  {
    model: 'IPC6414LR-X5UPW',
    name:  'UNV 4MP LightHunter 5x Mini PTZ Camera',
    description: '4MP, 5x Optical Zoom, Full-color, H.265, IP66, PoE',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '4mp', '5x', 'mini', 'lighthunter'],
  },
  {
    model: 'IPC6418LR-X5UPW',
    name:  'UNV 8MP LightHunter 5x Mini PTZ Camera',
    description: '8MP 4K, 5x Optical Zoom, Full-color, H.265, IP66, PoE',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '8mp', '4k', '5x', 'mini', 'lighthunter'],
  },

  // Speed Dome PTZ
  {
    model: 'IPC6852SR-X33U',
    name:  'UNV 2MP 33x LightHunter Speed Dome PTZ',
    description: '2MP, 33x Optical Zoom, IR 100m, H.265, IP66, PoE+, 360° continuous',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '2mp', '33x', 'speed dome', 'outdoor', 'zoom'],
  },
  {
    model: 'IPC6854SR-X22U',
    name:  'UNV 4MP 22x LightHunter Speed Dome PTZ',
    description: '4MP, 22x Optical Zoom, IR 100m, H.265, IP66, PoE+',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '4mp', '22x', 'speed dome'],
  },
  {
    model: 'IPC6858SR-X38UP',
    name:  'UNV 8MP 38x LightHunter Speed Dome PTZ',
    description: '8MP 4K, 38x Optical Zoom, Full-color, H.265, IP67, PoE+',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '8mp', '4k', '38x', 'lighthunter', 'speed dome'],
  },
  {
    model: 'IPC6222ER-X20P',
    name:  'UNV 2MP 20x IR Network PTZ Camera',
    description: '2MP, 20x Optical Zoom, Smart IR 100m, H.265, IP66, 24VAC/PoE+',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '2mp', '20x', 'ir', 'outdoor'],
  },
  {
    model: 'IPC6224ER-X20P',
    name:  'UNV 4MP 20x IR Network PTZ Camera',
    description: '4MP, 20x Optical Zoom, Smart IR 100m, H.265, IP66',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '4mp', '20x', 'ir'],
  },
  {
    model: 'IPC6225ER-X30',
    name:  'UNV 5MP 30x IR Network PTZ Camera',
    description: '5MP, 30x Optical Zoom, Smart IR 150m, H.265, IP66',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '5mp', '30x', 'ir', 'outdoor'],
  },

  // Mini Dome PTZ
  {
    model: 'IPC6352EFW-ISUPK',
    name:  'UNV 2MP Starlight IR WDR Mini Dome PTZ',
    description: '2MP, 4x Optical Zoom, Starlight, WDR, Indoor, H.265',
    category: 'PTZ Camera',
    brand: 'UNV',
    keywords: ['ptz', '2mp', 'starlight', 'mini dome', 'indoor', 'wdr'],
  },

  // ══════════════════════════════════════════════════════════
  // NETWORK VIDEO RECORDERS (NVR)
  // ══════════════════════════════════════════════════════════

  // Entry-level PoE NVR
  {
    model: 'NVR301-04B-P4',
    name:  'UNV 4-Channel PoE NVR',
    description: '4CH, 4x PoE, 1x SATA (up to 10TB), H.265, HDMI+VGA, 1080P playback',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '4ch', 'poe', '4 channel', 'recorder'],
  },
  {
    model: 'NVR301-08B-P8',
    name:  'UNV 8-Channel PoE NVR',
    description: '8CH, 8x PoE, 1x SATA (up to 10TB), H.265, HDMI+VGA',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '8ch', 'poe', '8 channel'],
  },
  {
    model: 'NVR301-16B-P16',
    name:  'UNV 16-Channel PoE NVR',
    description: '16CH, 16x PoE, 2x SATA (up to 20TB), H.265, 4K HDMI',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '16ch', 'poe', '16 channel'],
  },

  // Mid-range NVR
  {
    model: 'NVR302-16S',
    name:  'UNV 16-Channel NVR',
    description: '16CH, 2x SATA, H.265, 4K HDMI output, up to 8MP recording',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '16ch', 'mid range'],
  },
  {
    model: 'NVR302-32S',
    name:  'UNV 32-Channel NVR',
    description: '32CH, 2x SATA, H.265, 4K output, 8MP recording',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '32ch', '32 channel'],
  },
  {
    model: 'NVR302-16E-P16',
    name:  'UNV 16-Channel PoE NVR Pro',
    description: '16CH, 16x PoE+, 2x SATA, H.265, 4K HDMI, VCA analytics',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '16ch', 'poe', 'pro', 'vca'],
  },

  // Pro NVR
  {
    model: 'NVR504-32B',
    name:  'UNV 32-Channel Pro NVR',
    description: '32CH, 4x SATA (up to 40TB), H.265, 4K HDMI, RAID 0/1/5/6, VCA',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '32ch', 'pro', 'raid', '4k'],
  },
  {
    model: 'NVR504-64B',
    name:  'UNV 64-Channel Pro NVR',
    description: '64CH, 8x SATA (up to 80TB), H.265, 4K HDMI, RAID, VCA analytics',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '64ch', 'pro', 'raid', 'enterprise'],
  },
  {
    model: 'NVR508-128B',
    name:  'UNV 128-Channel Enterprise NVR',
    description: '128CH, 8x SATA, H.265, dual 4K HDMI, RAID, redundant power',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '128ch', 'enterprise', 'raid', 'redundant'],
  },
  {
    model: 'NVR516-128B',
    name:  'UNV 128-Channel Ultra NVR',
    description: '128CH, 16x SATA (up to 160TB), H.265, RAID, dual 4K HDMI',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '128ch', 'ultra', '16 sata', 'large storage'],
  },
  {
    model: 'NVR516-256B',
    name:  'UNV 256-Channel Ultra NVR',
    description: '256CH, 16x SATA, H.265, RAID, quad HDMI output',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '256ch', 'ultra', 'enterprise'],
  },

  // Mini NVR
  {
    model: 'NVR-104MH-C',
    name:  'UNV 4-Channel Mini NVR',
    description: '4CH, 1x SATA (up to 6TB), H.265, HDMI, compact desktop',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '4ch', 'mini', 'compact', 'desktop'],
  },
  {
    model: 'NVR-108MH-C',
    name:  'UNV 8-Channel Mini NVR',
    description: '8CH, 1x SATA (up to 6TB), H.265, HDMI, compact',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '8ch', 'mini', 'compact'],
  },
  {
    model: 'NVR-116MH-C',
    name:  'UNV 16-Channel Mini NVR',
    description: '16CH, 2x SATA, H.265, HDMI+VGA, compact desktop',
    category: 'NVR',
    brand: 'UNV',
    keywords: ['nvr', '16ch', 'mini', 'compact'],
  },

  // ══════════════════════════════════════════════════════════
  // HYBRID DVR (XVR)
  // ══════════════════════════════════════════════════════════
  {
    model: 'XVR301-04G3',
    name:  'UNV 4-Channel Hybrid DVR',
    description: '4CH, 5MP-Lite, Analog/TVI/CVI/AHD/IP hybrid, 1x SATA, H.265+',
    category: 'DVR',
    brand: 'UNV',
    keywords: ['dvr', 'xvr', '4ch', 'analog', 'hybrid', 'ahd', 'tvi', 'cvi'],
  },
  {
    model: 'XVR301-08G3',
    name:  'UNV 8-Channel Hybrid DVR',
    description: '8CH, 5MP-Lite, Hybrid (Analog+IP), 1x SATA, H.265+',
    category: 'DVR',
    brand: 'UNV',
    keywords: ['dvr', 'xvr', '8ch', 'hybrid'],
  },
  {
    model: 'XVR301-16G3',
    name:  'UNV 16-Channel Hybrid DVR',
    description: '16CH, 5MP-Lite, Hybrid, 2x SATA, H.265+, HDMI+VGA',
    category: 'DVR',
    brand: 'UNV',
    keywords: ['dvr', 'xvr', '16ch', 'hybrid'],
  },
  {
    model: 'XVR301-32G3',
    name:  'UNV 32-Channel Hybrid DVR',
    description: '32CH, 5MP-Lite, Hybrid Analog+IP, 2x SATA, H.265+',
    category: 'DVR',
    brand: 'UNV',
    keywords: ['dvr', 'xvr', '32ch', 'hybrid'],
  },

  // ══════════════════════════════════════════════════════════
  // UAC — UNIVERSAL ACCESS CONTROL
  // ══════════════════════════════════════════════════════════

  // Access Control Panels / Controllers
  {
    model: 'UAC1202B-P',
    name:  'UNV UAC 2-Door Access Controller',
    description: '2-door access control panel, supports face/card/PIN, TCP/IP, PoE, RS-485',
    category: 'UAC - Access Controller',
    brand: 'UNV',
    keywords: ['uac', 'access control', '2 door', 'controller', 'panel', 'face', 'card', 'poe'],
  },
  {
    model: 'UAC1204B-P',
    name:  'UNV UAC 4-Door Access Controller',
    description: '4-door access control panel, face/card/PIN, TCP/IP, PoE, Wiegand',
    category: 'UAC - Access Controller',
    brand: 'UNV',
    keywords: ['uac', 'access control', '4 door', 'controller', 'wiegand'],
  },
  {
    model: 'UAC1208B-P',
    name:  'UNV UAC 8-Door Access Controller',
    description: '8-door access control panel, TCP/IP, PoE, RS-485, Wiegand, anti-passback',
    category: 'UAC - Access Controller',
    brand: 'UNV',
    keywords: ['uac', 'access control', '8 door', 'controller', 'anti-passback'],
  },

  // Face Recognition Terminals
  {
    model: 'OET-213H-BTS1',
    name:  'UNV Face Recognition Access Terminal',
    description: 'Face recognition terminal, 7" touch screen, card reader, temperature detection, H.265',
    category: 'UAC - Face Terminal',
    brand: 'UNV',
    keywords: ['uac', 'face recognition', 'terminal', 'temperature', 'touch screen', '7 inch'],
  },
  {
    model: 'OET-213H-BTS2',
    name:  'UNV Face Recognition Terminal Pro',
    description: 'Face + iris recognition, 7" touch, card/PIN, temperature detection, dual camera',
    category: 'UAC - Face Terminal',
    brand: 'UNV',
    keywords: ['uac', 'face recognition', 'iris', 'terminal', 'temperature', 'dual camera'],
  },
  {
    model: 'OET-221H',
    name:  'UNV Face Recognition Terminal Slim',
    description: 'Face recognition, 4.3" screen, Mifare card, PIN, IP65, PoE, slim design',
    category: 'UAC - Face Terminal',
    brand: 'UNV',
    keywords: ['uac', 'face recognition', 'slim', 'mifare', 'ip65', 'poe'],
  },
  {
    model: 'OET-222H',
    name:  'UNV 2MP Face Recognition Terminal',
    description: '2MP face recognition, 4.3" screen, card+PIN, IP65, PoE, vandal-resistant',
    category: 'UAC - Face Terminal',
    brand: 'UNV',
    keywords: ['uac', 'face recognition', '2mp', 'ip65', 'vandal'],
  },
  {
    model: 'OET-223H',
    name:  'UNV Outdoor Face Recognition Terminal',
    description: 'Outdoor face recognition, IP65, IK08, sunlight readable, card+PIN+face',
    category: 'UAC - Face Terminal',
    brand: 'UNV',
    keywords: ['uac', 'face recognition', 'outdoor', 'ip65', 'ik08', 'sunlight'],
  },

  // Card Readers
  {
    model: 'OAR-2000A',
    name:  'UNV UAC Mifare Card Reader',
    description: 'Mifare 13.56MHz card reader, Wiegand 26/34, RS-485, IP65, LED+buzzer',
    category: 'UAC - Card Reader',
    brand: 'UNV',
    keywords: ['uac', 'card reader', 'mifare', 'wiegand', '13.56mhz', 'ip65'],
  },
  {
    model: 'OAR-2000B',
    name:  'UNV UAC EM Card Reader',
    description: 'EM 125kHz card reader, Wiegand 26/34, RS-485, IP65, LED+buzzer',
    category: 'UAC - Card Reader',
    brand: 'UNV',
    keywords: ['uac', 'card reader', 'em', '125khz', 'wiegand', 'rfid'],
  },
  {
    model: 'OAR-3000A',
    name:  'UNV UAC Dual-Frequency Card Reader',
    description: 'Dual frequency 13.56MHz + 125kHz, Wiegand, RS-485, IP65, weatherproof',
    category: 'UAC - Card Reader',
    brand: 'UNV',
    keywords: ['uac', 'card reader', 'dual frequency', 'mifare', 'em', 'wiegand'],
  },

  // Electric Locks
  {
    model: 'OAL-200-12',
    name:  'UNV UAC 180KG Electromagnetic Lock',
    description: '180KG holding force, 12VDC, surface mount, LED indicator, fail-safe',
    category: 'UAC - Electric Lock',
    brand: 'UNV',
    keywords: ['uac', 'electromagnetic lock', 'magloc', '180kg', 'fail safe', 'electric lock'],
  },
  {
    model: 'OAL-200-34',
    name:  'UNV UAC 280KG Electromagnetic Lock',
    description: '280KG holding force, 12VDC, surface mount, fail-safe, LED',
    category: 'UAC - Electric Lock',
    brand: 'UNV',
    keywords: ['uac', 'electromagnetic lock', '280kg', 'fail safe'],
  },
  {
    model: 'OAL-400-12',
    name:  'UNV UAC 600KG Double Electromagnetic Lock',
    description: '600KG holding force, double door, 12VDC, fail-safe, surface mount',
    category: 'UAC - Electric Lock',
    brand: 'UNV',
    keywords: ['uac', 'electromagnetic lock', '600kg', 'double door'],
  },
  {
    model: 'OAL-100-12',
    name:  'UNV UAC Electric Strike Lock',
    description: 'Electric strike lock, 12VDC, fail-secure, flush mount, door frame',
    category: 'UAC - Electric Lock',
    brand: 'UNV',
    keywords: ['uac', 'electric strike', 'fail secure', 'door frame'],
  },

  // Exit Buttons
  {
    model: 'OAE-100',
    name:  'UNV UAC Exit Button',
    description: 'Illuminated exit push button, surface mount, IP30, NC/NO contact',
    category: 'UAC - Exit Button',
    brand: 'UNV',
    keywords: ['uac', 'exit button', 'push button', 'egress', 'door release'],
  },
  {
    model: 'OAE-200',
    name:  'UNV UAC Stainless Steel Exit Button',
    description: 'Stainless steel exit button, flush mount, IP65, vandal-resistant',
    category: 'UAC - Exit Button',
    brand: 'UNV',
    keywords: ['uac', 'exit button', 'stainless', 'vandal', 'ip65'],
  },

  // Power Supplies
  {
    model: 'OAP-120-12',
    name:  'UNV UAC Access Control Power Supply 12V',
    description: '12VDC, 5A, 60W, with battery backup connector, for access control systems',
    category: 'UAC - Power Supply',
    brand: 'UNV',
    keywords: ['uac', 'power supply', '12v', '5a', 'battery backup', 'access control'],
  },
  {
    model: 'OAP-240-12',
    name:  'UNV UAC Access Control Power Supply 12V 10A',
    description: '12VDC, 10A, 120W, battery backup, for access control and electric locks',
    category: 'UAC - Power Supply',
    brand: 'UNV',
    keywords: ['uac', 'power supply', '12v', '10a', 'battery backup'],
  },

  // Turnstiles / Gates
  {
    model: 'OAT-3101',
    name:  'UNV UAC Flap Barrier Turnstile',
    description: 'Flap barrier turnstile, bi-directional, face recognition compatible, 304 stainless',
    category: 'UAC - Turnstile',
    brand: 'UNV',
    keywords: ['uac', 'turnstile', 'flap barrier', 'bi-directional', 'stainless'],
  },
  {
    model: 'OAT-3201',
    name:  'UNV UAC Swing Barrier Turnstile',
    description: 'Swing barrier, bi-directional, face recognition terminal compatible, wide passage',
    category: 'UAC - Turnstile',
    brand: 'UNV',
    keywords: ['uac', 'turnstile', 'swing barrier', 'wide passage', 'disability'],
  },
  {
    model: 'OAT-3301',
    name:  'UNV UAC Tripod Turnstile',
    description: 'Tripod turnstile, uni-directional or bi-directional, card/face, compact',
    category: 'UAC - Turnstile',
    brand: 'UNV',
    keywords: ['uac', 'turnstile', 'tripod', 'compact', 'entrance'],
  },

  // Video Intercom
  {
    model: 'OVP-D4200A-M',
    name:  'UNV 4MP Video Intercom Door Station',
    description: '4MP door station, face recognition, card/PIN, IP65, IK08, PoE, H.265',
    category: 'UAC - Video Intercom',
    brand: 'UNV',
    keywords: ['uac', 'video intercom', 'door station', 'face', 'card', 'ip65', 'ik08'],
  },
  {
    model: 'OVP-D4200A-L',
    name:  'UNV Video Intercom Lobby Door Station',
    description: 'Lobby door station, 4MP, face recognition, card/PIN, touch screen',
    category: 'UAC - Video Intercom',
    brand: 'UNV',
    keywords: ['uac', 'video intercom', 'lobby', 'face recognition', 'touch screen'],
  },
  {
    model: 'OVP-I6200-P',
    name:  'UNV 7" Video Intercom Indoor Monitor',
    description: '7" touchscreen indoor monitor, HD video, two-way audio, PoE, H.265',
    category: 'UAC - Video Intercom',
    brand: 'UNV',
    keywords: ['uac', 'video intercom', 'indoor monitor', '7 inch', 'touchscreen', 'poe'],
  },
  {
    model: 'OVP-I6200-W',
    name:  'UNV 7" Video Intercom Indoor Monitor WiFi',
    description: '7" touchscreen indoor monitor, HD video, two-way audio, WiFi, H.265',
    category: 'UAC - Video Intercom',
    brand: 'UNV',
    keywords: ['uac', 'video intercom', 'indoor monitor', 'wifi', '7 inch'],
  },

  // ══════════════════════════════════════════════════════════
  // THERMAL CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'IPC-T-SD2A425-X5-TH',
    name:  'UNV Thermal + Optical PTZ Camera',
    description: 'Thermal + 4MP optical, 5x zoom, temperature detection, H.265, IP66',
    category: 'IP Camera - Thermal',
    brand: 'UNV',
    keywords: ['thermal', 'ptz', 'temperature', 'optical', 'dual sensor'],
  },
  {
    model: 'TIC2621SE-F35',
    name:  'UNV Thermal Network Camera 35mm',
    description: '25×19 thermal sensor, 35mm lens, temperature anomaly detection, H.265',
    category: 'IP Camera - Thermal',
    brand: 'UNV',
    keywords: ['thermal', 'temperature', '35mm', 'anomaly detection'],
  },

  // ══════════════════════════════════════════════════════════
  // PoE SWITCHES
  // ══════════════════════════════════════════════════════════
  {
    model: 'NSW2020-10MX',
    name:  'UNV 8-Port PoE Smart Switch',
    description: '8x PoE + 2x Uplink, 120W, H.265 optimized, plug-and-play, web managed',
    category: 'PoE Switch',
    brand: 'UNV',
    keywords: ['poe switch', '8 port', '120w', 'smart switch', 'unv switch'],
  },
  {
    model: 'NSW2020-18MX',
    name:  'UNV 16-Port PoE Smart Switch',
    description: '16x PoE + 2x Uplink, 230W, web managed, CCTV optimized',
    category: 'PoE Switch',
    brand: 'UNV',
    keywords: ['poe switch', '16 port', '230w', 'smart switch'],
  },
  {
    model: 'NSW2030-26MX',
    name:  'UNV 24-Port PoE Managed Switch',
    description: '24x GE PoE + 2x SFP, 370W, full L2 managed, VLAN, QoS',
    category: 'PoE Switch',
    brand: 'UNV',
    keywords: ['poe switch', '24 port', '370w', 'managed', 'sfp', 'vlan'],
  },

  // ══════════════════════════════════════════════════════════
  // ACCESSORIES
  // ══════════════════════════════════════════════════════════
  {
    model: 'TR-UP06-A-IN',
    name:  'UNV Camera Junction Box (Bullet)',
    description: 'Wall/ceiling mount junction box for bullet cameras, aluminum, indoor/outdoor',
    category: 'Accessory',
    brand: 'UNV',
    keywords: ['junction box', 'bullet mount', 'bracket', 'accessory'],
  },
  {
    model: 'TR-WM03-D-IN',
    name:  'UNV Wall Mount Bracket (Dome)',
    description: 'Wall mount bracket for dome/turret cameras, aluminum',
    category: 'Accessory',
    brand: 'UNV',
    keywords: ['wall mount', 'bracket', 'dome', 'turret'],
  },
  {
    model: 'TR-CE45-A-IN',
    name:  'UNV Ceiling Mount Pendant (Bullet/Dome)',
    description: 'Pendant ceiling mount adapter for bullet and dome cameras',
    category: 'Accessory',
    brand: 'UNV',
    keywords: ['ceiling mount', 'pendant', 'bracket'],
  },
  {
    model: 'TR-FM28-A-IN',
    name:  'UNV Pole Mount Bracket',
    description: 'Adjustable pole/wall mount bracket for PTZ and bullet cameras, up to 63mm pole',
    category: 'Accessory',
    brand: 'UNV',
    keywords: ['pole mount', 'bracket', 'ptz mount', 'outdoor'],
  },
  {
    model: 'TR-UF45-A-IN',
    name:  'UNV Corner Mount Bracket',
    description: 'Corner mount bracket, adjustable angle, dome and bullet camera compatible',
    category: 'Accessory',
    brand: 'UNV',
    keywords: ['corner mount', 'bracket', 'accessory'],
  },

// ══════════════════════════════════════════════════════════
  // UNV MOUNTING HARDWARE & ACCESSORIES
  // ══════════════════════════════════════════════════════════

  // Junction Boxes
  {
    model: 'TR-UP06-B-IN',
    name:  'UNV Junction Box for Bullet Camera (Large)',
    description: 'Large aluminum junction box for bullet cameras with longer back-box',
    category: 'Accessory - Junction Box',
    brand: 'UNV',
    keywords: ['junction box', 'bullet', 'large', 'aluminum'],
  },
  {
    model: 'TR-JB07-G-IN',
    name:  'UNV Concealed Junction Box for Dome Camera',
    description: 'Concealed junction box for dome/turret cameras, ceiling flush mount',
    category: 'Accessory - Junction Box',
    brand: 'UNV',
    keywords: ['junction box', 'dome', 'turret', 'concealed', 'ceiling'],
  },

  // Wall Mount Brackets
  {
    model: 'TR-WM03-B-IN',
    name:  'UNV Wall Mount Bracket for Bullet Camera',
    description: 'Aluminum wall mount bracket for bullet cameras',
    category: 'Accessory - Wall Mount',
    brand: 'UNV',
    keywords: ['wall mount', 'bracket', 'bullet'],
  },
  {
    model: 'TR-WM01-B-IN',
    name:  'UNV Wall Mount Pendant for PTZ Camera',
    description: 'Heavy-duty wall mount pendant arm for PTZ speed dome cameras',
    category: 'Accessory - Wall Mount',
    brand: 'UNV',
    keywords: ['wall mount', 'ptz', 'pendant', 'speed dome', 'heavy duty'],
  },

  // Ceiling / Pendant Mounts
  {
    model: 'TR-CE45-D-IN',
    name:  'UNV Ceiling Drop Mount for PTZ',
    description: 'Ceiling drop mount for PTZ cameras, adjustable drop length',
    category: 'Accessory - Ceiling Mount',
    brand: 'UNV',
    keywords: ['ceiling mount', 'drop', 'ptz', 'adjustable'],
  },

  // Pole / Corner Mounts

  // Conduit Adapters & Back Boxes
  {
    model: 'TR-A01-IN',
    name:  'UNV Conduit Adapter (1/2 inch)',
    description: '1/2 inch conduit adapter for camera junction boxes',
    category: 'Accessory - Conduit',
    brand: 'UNV',
    keywords: ['conduit', 'adapter', '1/2 inch', 'junction box'],
  },
  {
    model: 'TR-A02-IN',
    name:  'UNV Conduit Adapter (3/4 inch)',
    description: '3/4 inch conduit adapter for camera junction boxes',
    category: 'Accessory - Conduit',
    brand: 'UNV',
    keywords: ['conduit', 'adapter', '3/4 inch'],
  },

  // Sun Shields / Housings
  {
    model: 'TR-SH04-B-IN',
    name:  'UNV Sun Shield for Bullet Camera',
    description: 'Aluminum sun shield / rain cover for outdoor bullet cameras',
    category: 'Accessory - Sun Shield',
    brand: 'UNV',
    keywords: ['sun shield', 'rain cover', 'bullet', 'outdoor', 'aluminum'],
  },
  {
    model: 'TR-SH04-D-IN',
    name:  'UNV Sun Shield for Dome Camera',
    description: 'Aluminum sun shield for outdoor dome/turret cameras',
    category: 'Accessory - Sun Shield',
    brand: 'UNV',
    keywords: ['sun shield', 'dome', 'outdoor', 'aluminum'],
  },
]

export const UNV_MODEL_PREFIXES = [
  'IPC', 'NVR', 'XVR', 'OET', 'OAR', 'OAL', 'OAE', 'OAP',
  'OAT', 'OVP', 'TIC', 'NSW', 'TR-', 'UAC',
]

