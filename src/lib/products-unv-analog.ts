// ============================================================
// UNV (Uniview) Analog Camera Database
// UAV Series — TVI/AHD/CVI/CVBS (4-in-1)
// Prefix: UAV = Uniview Analog Video
// Naming: UAV-[Type][Resolution][Series]-[Lens][Variant]
//   Type:  B = Bullet, D = Dome, T = Turret, P = PTZ
//   Res:   112=1MP, 122=2MP, 124=4MP, 125=5MP, 128=8MP
//   Lens:  F28=2.8mm, F36=3.6mm, F40=4.0mm, F60=6.0mm,
//          Z=motorized zoom, VF=varifocal
// ============================================================

import type { LocalProduct } from './products-unv'

export const UNV_ANALOG_PRODUCTS: LocalProduct[] = [

  // ══════════════════════════════════════════════════════════
  // UAV BULLET CAMERAS
  // ══════════════════════════════════════════════════════════

  // 1MP Bullet
  {
    model: 'UAV-B112-F28',
    name:  'UNV 1MP Analog Bullet Camera 2.8mm',
    description: '1MP, 2.8mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 20m, IP67, 12VDC',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '1mp', '720p', '2.8mm', '4in1', 'tvi', 'ahd', 'cvi', 'cvbs', 'ir', 'outdoor', 'uav'],
  },
  {
    model: 'UAV-B112-F36',
    name:  'UNV 1MP Analog Bullet Camera 3.6mm',
    description: '1MP, 3.6mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 20m, IP67, 12VDC',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '1mp', '720p', '3.6mm', '4in1', 'tvi', 'ahd'],
  },
  {
    model: 'UAV-B112-F40',
    name:  'UNV 1MP Analog Bullet Camera 4.0mm',
    description: '1MP, 4.0mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 20m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '1mp', '720p', '4mm', '4in1'],
  },

  // 2MP Bullet
  {
    model: 'UAV-B122-F28',
    name:  'UNV 2MP Analog Bullet Camera 2.8mm',
    description: '2MP, 2.8mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 40m, IP67, 12VDC',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', '1080p', '2.8mm', '4in1', 'tvi', 'ahd', 'cvi', 'ir40m'],
  },
  {
    model: 'UAV-B122-F36',
    name:  'UNV 2MP Analog Bullet Camera 3.6mm',
    description: '2MP, 3.6mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 40m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', '1080p', '3.6mm', '4in1'],
  },
  {
    model: 'UAV-B122-F40',
    name:  'UNV 2MP Analog Bullet Camera 4.0mm',
    description: '2MP, 4.0mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 40m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', '1080p', '4mm', '4in1'],
  },
  {
    model: 'UAV-B122-F60',
    name:  'UNV 2MP Analog Bullet Camera 6.0mm',
    description: '2MP, 6.0mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 50m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', '6mm', '4in1', 'long range'],
  },
  {
    model: 'UAV-B122-VF',
    name:  'UNV 2MP Analog Bullet Camera Varifocal',
    description: '2MP, 2.8~12mm varifocal lens, 4-in-1, Smart IR 60m, IP67, manual zoom',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', 'varifocal', '2.8-12mm', 'manual zoom'],
  },
  {
    model: 'UAV-B122-Z',
    name:  'UNV 2MP Analog Bullet Camera Motorized',
    description: '2MP, 2.8~12mm motorized varifocal, 4-in-1, Smart IR 60m, IP67, auto zoom',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', 'motorized', 'auto zoom', 'varifocal'],
  },

  // 4MP Bullet
  {
    model: 'UAV-B124-F28',
    name:  'UNV 4MP Analog Bullet Camera 2.8mm',
    description: '4MP, 2.8mm fixed lens, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 40m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', '2.8mm', '4in1', 'tvi', 'ahd'],
  },
  {
    model: 'UAV-B124-F36',
    name:  'UNV 4MP Analog Bullet Camera 3.6mm',
    description: '4MP, 3.6mm fixed lens, 4-in-1, Smart IR 40m, IP67, 12VDC',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', '3.6mm', '4in1'],
  },
  {
    model: 'UAV-B124-F40',
    name:  'UNV 4MP Analog Bullet Camera 4.0mm',
    description: '4MP, 4.0mm fixed lens, 4-in-1, Smart IR 50m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', '4mm', '4in1'],
  },
  {
    model: 'UAV-B124-VF',
    name:  'UNV 4MP Analog Bullet Camera Varifocal',
    description: '4MP, 2.8~12mm varifocal, 4-in-1, Smart IR 60m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', 'varifocal', '2.8-12mm'],
  },
  {
    model: 'UAV-B124-Z',
    name:  'UNV 4MP Analog Bullet Camera Motorized',
    description: '4MP, 2.8~12mm motorized, 4-in-1, Smart IR 60m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', 'motorized', 'zoom'],
  },

  // 5MP Bullet
  {
    model: 'UAV-B125-F28',
    name:  'UNV 5MP Analog Bullet Camera 2.8mm',
    description: '5MP, 2.8mm fixed, 4-in-1, Smart IR 40m, IP67, H.265 DVR compatible',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '5mp', '2.8mm', '4in1'],
  },
  {
    model: 'UAV-B125-F36',
    name:  'UNV 5MP Analog Bullet Camera 3.6mm',
    description: '5MP, 3.6mm fixed, 4-in-1, Smart IR 40m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '5mp', '3.6mm', '4in1'],
  },
  {
    model: 'UAV-B125-F40',
    name:  'UNV 5MP Analog Bullet Camera 4.0mm',
    description: '5MP, 4.0mm fixed, 4-in-1, Smart IR 50m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '5mp', '4mm', '4in1'],
  },

  // 8MP Bullet
  {
    model: 'UAV-B128-F28',
    name:  'UNV 8MP 4K Analog Bullet Camera 2.8mm',
    description: '8MP 4K, 2.8mm fixed, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 60m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '8mp', '4k', '2.8mm', '4in1'],
  },
  {
    model: 'UAV-B128-F40',
    name:  'UNV 8MP 4K Analog Bullet Camera 4.0mm',
    description: '8MP 4K, 4.0mm fixed, 4-in-1, Smart IR 60m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '8mp', '4k', '4mm'],
  },

  // ══════════════════════════════════════════════════════════
  // UAV DOME CAMERAS
  // ══════════════════════════════════════════════════════════

  // 1MP Dome
  {
    model: 'UAV-D112-F28',
    name:  'UNV 1MP Analog Dome Camera 2.8mm',
    description: '1MP, 2.8mm fixed, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 20m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '1mp', '720p', '2.8mm', '4in1', 'ik10'],
  },
  {
    model: 'UAV-D112-F36',
    name:  'UNV 1MP Analog Dome Camera 3.6mm',
    description: '1MP, 3.6mm fixed, 4-in-1, Smart IR 20m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '1mp', '3.6mm', 'ik10'],
  },

  // 2MP Dome
  {
    model: 'UAV-D122-F28',
    name:  'UNV 2MP Analog Dome Camera 2.8mm',
    description: '2MP, 2.8mm fixed, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', '1080p', '2.8mm', '4in1', 'ik10', 'vandal'],
  },
  {
    model: 'UAV-D122-F36',
    name:  'UNV 2MP Analog Dome Camera 3.6mm',
    description: '2MP, 3.6mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', '3.6mm', 'ik10'],
  },
  {
    model: 'UAV-D122-F40',
    name:  'UNV 2MP Analog Dome Camera 4.0mm',
    description: '2MP, 4.0mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', '4mm'],
  },
  {
    model: 'UAV-D122-VF',
    name:  'UNV 2MP Analog Dome Camera Varifocal',
    description: '2MP, 2.8~12mm varifocal, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', 'varifocal', 'ik10'],
  },

  // 4MP Dome
  {
    model: 'UAV-D124-F28',
    name:  'UNV 4MP Analog Dome Camera 2.8mm',
    description: '4MP, 2.8mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', '2.8mm', 'ik10'],
  },
  {
    model: 'UAV-D124-F36',
    name:  'UNV 4MP Analog Dome Camera 3.6mm',
    description: '4MP, 3.6mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', '3.6mm'],
  },
  {
    model: 'UAV-D124-F40',
    name:  'UNV 4MP Analog Dome Camera 4.0mm',
    description: '4MP, 4.0mm fixed, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', '4mm'],
  },
  {
    model: 'UAV-D124-VF',
    name:  'UNV 4MP Analog Dome Camera Varifocal',
    description: '4MP, 2.8~12mm varifocal, 4-in-1, Smart IR 50m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', 'varifocal'],
  },

  // 5MP Dome
  {
    model: 'UAV-D125-F28',
    name:  'UNV 5MP Analog Dome Camera 2.8mm',
    description: '5MP, 2.8mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '5mp', '2.8mm'],
  },
  {
    model: 'UAV-D125-F36',
    name:  'UNV 5MP Analog Dome Camera 3.6mm',
    description: '5MP, 3.6mm fixed, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '5mp', '3.6mm'],
  },
  {
    model: 'UAV-D125-F40',
    name:  'UNV 5MP Analog Dome Camera 4.0mm',
    description: '5MP, 4.0mm fixed, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '5mp', '4mm'],
  },

  // 8MP Dome
  {
    model: 'UAV-D128-F28',
    name:  'UNV 8MP 4K Analog Dome Camera 2.8mm',
    description: '8MP 4K, 2.8mm fixed, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '8mp', '4k', '2.8mm'],
  },
  {
    model: 'UAV-D128-F40',
    name:  'UNV 8MP 4K Analog Dome Camera 4.0mm',
    description: '8MP 4K, 4.0mm fixed, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '8mp', '4k', '4mm'],
  },

  // ══════════════════════════════════════════════════════════
  // UAV TURRET CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'UAV-T122-F28',
    name:  'UNV 2MP Analog Turret Camera 2.8mm',
    description: '2MP, 2.8mm fixed, 4-in-1 (TVI/AHD/CVI/CVBS), Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', 'eyeball', '2mp', '2.8mm', '4in1'],
  },
  {
    model: 'UAV-T122-F36',
    name:  'UNV 2MP Analog Turret Camera 3.6mm',
    description: '2MP, 3.6mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '2mp', '3.6mm'],
  },
  {
    model: 'UAV-T122-F40',
    name:  'UNV 2MP Analog Turret Camera 4.0mm',
    description: '2MP, 4.0mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '2mp', '4mm'],
  },
  {
    model: 'UAV-T124-F28',
    name:  'UNV 4MP Analog Turret Camera 2.8mm',
    description: '4MP, 2.8mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '4mp', '2.8mm'],
  },
  {
    model: 'UAV-T124-F36',
    name:  'UNV 4MP Analog Turret Camera 3.6mm',
    description: '4MP, 3.6mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '4mp', '3.6mm'],
  },
  {
    model: 'UAV-T125-F28',
    name:  'UNV 5MP Analog Turret Camera 2.8mm',
    description: '5MP, 2.8mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '5mp', '2.8mm'],
  },
  {
    model: 'UAV-T128-F28',
    name:  'UNV 8MP 4K Analog Turret Camera 2.8mm',
    description: '8MP 4K, 2.8mm fixed, 4-in-1, Smart IR 30m, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '8mp', '4k', '2.8mm'],
  },

  // ══════════════════════════════════════════════════════════
  // UAV FULL-COLOR (COLORHUNTER) ANALOG CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'UAV-B122-F28-WL',
    name:  'UNV 2MP ColorHunter Analog Bullet Camera 2.8mm',
    description: '2MP, 2.8mm, full-color 24/7, warm light LED, 4-in-1, IP67, 40m illumination',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', 'fullcolor', 'colorhunter', 'white light', 'wl', 'color night'],
  },
  {
    model: 'UAV-B124-F28-WL',
    name:  'UNV 4MP ColorHunter Analog Bullet Camera 2.8mm',
    description: '4MP, 2.8mm, full-color 24/7, warm light LED, 4-in-1, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', 'fullcolor', 'colorhunter', 'white light'],
  },
  {
    model: 'UAV-D122-F28-WL',
    name:  'UNV 2MP ColorHunter Analog Dome Camera 2.8mm',
    description: '2MP, 2.8mm, full-color 24/7, warm light LED, 4-in-1, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', 'fullcolor', 'colorhunter', 'wl', 'color night'],
  },
  {
    model: 'UAV-D124-F28-WL',
    name:  'UNV 4MP ColorHunter Analog Dome Camera 2.8mm',
    description: '4MP, 2.8mm, full-color 24/7, warm light, 4-in-1, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', 'fullcolor', 'colorhunter'],
  },
  {
    model: 'UAV-T122-F28-WL',
    name:  'UNV 2MP ColorHunter Analog Turret Camera',
    description: '2MP, 2.8mm, full-color 24/7, warm light LED, 4-in-1, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '2mp', 'fullcolor', 'colorhunter'],
  },
  {
    model: 'UAV-T124-F28-WL',
    name:  'UNV 4MP ColorHunter Analog Turret Camera',
    description: '4MP, 2.8mm, full-color 24/7, warm light LED, 4-in-1, IP67',
    category: 'Analog Camera - Turret',
    brand: 'UNV',
    keywords: ['analog', 'turret', '4mp', 'fullcolor', 'colorhunter'],
  },

  // ══════════════════════════════════════════════════════════
  // UAV ANALOG PTZ CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'UAV-P122-X4',
    name:  'UNV 2MP Analog 4x PTZ Camera',
    description: '2MP, 4x optical zoom, 4-in-1, IR 30m, IP66, 360° pan, 90° tilt',
    category: 'Analog Camera - PTZ',
    brand: 'UNV',
    keywords: ['analog', 'ptz', '2mp', '4x', 'zoom', 'pan tilt'],
  },
  {
    model: 'UAV-P122-X18',
    name:  'UNV 2MP Analog 18x PTZ Camera',
    description: '2MP, 18x optical zoom, 4-in-1, IR 80m, IP66, speed dome',
    category: 'Analog Camera - PTZ',
    brand: 'UNV',
    keywords: ['analog', 'ptz', '2mp', '18x', 'zoom', 'speed dome'],
  },
  {
    model: 'UAV-P124-X4',
    name:  'UNV 4MP Analog 4x PTZ Camera',
    description: '4MP, 4x optical zoom, 4-in-1, IR 30m, IP66, 360° continuous pan',
    category: 'Analog Camera - PTZ',
    brand: 'UNV',
    keywords: ['analog', 'ptz', '4mp', '4x', 'zoom'],
  },

  // ══════════════════════════════════════════════════════════
  // UAV STARLIGHT ANALOG CAMERAS
  // ══════════════════════════════════════════════════════════
  {
    model: 'UAV-B122-F28-SL',
    name:  'UNV 2MP Starlight Analog Bullet Camera',
    description: '2MP, 2.8mm, Starlight ultra-low light, 4-in-1, Smart IR 40m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '2mp', 'starlight', 'low light', 'night vision'],
  },
  {
    model: 'UAV-B124-F28-SL',
    name:  'UNV 4MP Starlight Analog Bullet Camera',
    description: '4MP, 2.8mm, Starlight, 4-in-1, Smart IR 50m, IP67',
    category: 'Analog Camera - Bullet',
    brand: 'UNV',
    keywords: ['analog', 'bullet', '4mp', 'starlight', 'low light'],
  },
  {
    model: 'UAV-D122-F28-SL',
    name:  'UNV 2MP Starlight Analog Dome Camera',
    description: '2MP, 2.8mm, Starlight, 4-in-1, Smart IR 30m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '2mp', 'starlight', 'low light'],
  },
  {
    model: 'UAV-D124-F28-SL',
    name:  'UNV 4MP Starlight Analog Dome Camera',
    description: '4MP, 2.8mm, Starlight, 4-in-1, Smart IR 40m, IP67, IK10',
    category: 'Analog Camera - Dome',
    brand: 'UNV',
    keywords: ['analog', 'dome', '4mp', 'starlight'],
  },
]

export const UNV_ANALOG_MODEL_PREFIXES = ['UAV-']
