// Photographs of the studio's work, copied from the optimised set in site-v4 (public/img).
// id -> { w, h: original size, color: dominant colour shown while loading, files: { width: url } }
// To add a photo: put WebP files in public/img and add an entry here, then use its id in projects.js.
// portrait/kiran-adate-resume: the photograph from his resume (2 Sep 2025), on About (2026-12-02).
// The client's own photographs (ids kiran/…) come from clientImages.js, made by scripts/import-client-images.py.
import { clientImages } from './clientImages.js'
const studioImages = {"materials/steel":{"w":320,"h":320,"color":"#8a8f93","files":{"320":"/img/materials/steel-320.webp"}},"materials/stone":{"w":320,"h":320,"color":"#55585a","files":{"320":"/img/materials/stone-320.webp"}},"materials/bronze":{"w":320,"h":320,"color":"#3b3027","files":{"320":"/img/materials/bronze-320.webp"}},"portrait/kiran-adate-resume":{"w":635,"h":944,"color":"#88818c","files":{"480":"/img/portrait/kiran-adate-resume-480.webp","635":"/img/portrait/kiran-adate-resume-635.webp"}},"portrait/kiran-adate-seated":{"w":1340,"h":1700,"color":"#ECE9E3","files":{"480":"/img/portrait/kiran-adate-seated-480.webp","800":"/img/portrait/kiran-adate-seated-800.webp","1340":"/img/portrait/kiran-adate-seated-1340.webp"}},"portrait/kiran-adate":{"w":1074,"h":1465,"color":"#ECE9E3","files":{"480":"/img/portrait/kiran-adate-480.webp","800":"/img/portrait/kiran-adate-800.webp","1074":"/img/portrait/kiran-adate-1074.webp"}},
  "gallery/sculptures/67":{"w":966,"h":1288,"color":"#586868","files":{"480":"/img/gallery/sculptures/67-480.14264204.webp","960":"/img/gallery/sculptures/67-960.14264204.webp"}},
  "gallery/sculptures/68":{"w":966,"h":1288,"color":"#a8a8a8","files":{"480":"/img/gallery/sculptures/68-480.ca6dc708.webp","960":"/img/gallery/sculptures/68-960.ca6dc708.webp"}},
  "gallery/sculptures/69":{"w":966,"h":1288,"color":"#586878","files":{"480":"/img/gallery/sculptures/69-480.7bc4df2d.webp","960":"/img/gallery/sculptures/69-960.7bc4df2d.webp"}},
  "gallery/sculptures/70":{"w":966,"h":1288,"color":"#a8a8a8","files":{"480":"/img/gallery/sculptures/70-480.c07cf030.webp","960":"/img/gallery/sculptures/70-960.c07cf030.webp"}},
  "gallery/sculptures/71":{"w":966,"h":1288,"color":"#a8a8a8","files":{"480":"/img/gallery/sculptures/71-480.1d8b8784.webp","960":"/img/gallery/sculptures/71-960.1d8b8784.webp"}},
  "gallery/grc_products/1":{"w":4160,"h":3120,"color":"#f8f8f8","files":{"480":"/img/gallery/grc_products/1-480.3b05b3d5.webp","960":"/img/gallery/grc_products/1-960.3b05b3d5.webp","1600":"/img/gallery/grc_products/1-1600.3b05b3d5.webp"}},
  "gallery/grc_products/2":{"w":3120,"h":4160,"color":"#a8a8a8","files":{"480":"/img/gallery/grc_products/2-480.e5c4ae09.webp","960":"/img/gallery/grc_products/2-960.e5c4ae09.webp","1600":"/img/gallery/grc_products/2-1600.e5c4ae09.webp"}},
  "gallery/planters/2":{"w":4160,"h":2336,"color":"#080808","files":{"480":"/img/gallery/planters/2-480.b2848ef6.webp","960":"/img/gallery/planters/2-960.b2848ef6.webp","1600":"/img/gallery/planters/2-1600.b2848ef6.webp"}},
  "gallery/planters/3":{"w":3264,"h":2448,"color":"#181818","files":{"480":"/img/gallery/planters/3-480.b1d43c41.webp","960":"/img/gallery/planters/3-960.b1d43c41.webp","1600":"/img/gallery/planters/3-1600.b1d43c41.webp"}},
  "gallery/sculptures/15":{"w":1932,"h":2576,"color":"#181808","files":{"480":"/img/gallery/sculptures/15-480.db2cf3d8.webp","960":"/img/gallery/sculptures/15-960.db2cf3d8.webp","1600":"/img/gallery/sculptures/15-1600.db2cf3d8.webp"}},
  "gallery/sculptures/18":{"w":2448,"h":3264,"color":"#687888","files":{"480":"/img/gallery/sculptures/18-480.2a9b70bd.webp","960":"/img/gallery/sculptures/18-960.2a9b70bd.webp","1600":"/img/gallery/sculptures/18-1600.2a9b70bd.webp"}},
  "gallery/sculptures/28":{"w":1326,"h":2018,"color":"#984848","files":{"480":"/img/gallery/sculptures/28-480.99b24fd8.webp","960":"/img/gallery/sculptures/28-960.99b24fd8.webp","1326":"/img/gallery/sculptures/28-1326.99b24fd8.webp"}},
  "gallery/sculptures/40":{"w":1216,"h":2048,"color":"#f8f8f8","files":{"480":"/img/gallery/sculptures/40-480.9cbdd7db.webp","960":"/img/gallery/sculptures/40-960.9cbdd7db.webp","1200":"/img/gallery/sculptures/40-1200.9cbdd7db.webp"}},
  "gallery/sculptures/41":{"w":1216,"h":2048,"color":"#f8f8f8","files":{"480":"/img/gallery/sculptures/41-480.62822a92.webp","960":"/img/gallery/sculptures/41-960.62822a92.webp","1200":"/img/gallery/sculptures/41-1200.62822a92.webp"}},
  "gallery/sculptures/54":{"w":1704,"h":2272,"color":"#887878","files":{"480":"/img/gallery/sculptures/54-480.a8f14e62.webp","960":"/img/gallery/sculptures/54-960.a8f14e62.webp","1600":"/img/gallery/sculptures/54-1600.a8f14e62.webp"}},
  "gallery/sculptures/56":{"w":3247,"h":3872,"color":"#c8a898","files":{"480":"/img/gallery/sculptures/56-480.f4b41e50.webp","960":"/img/gallery/sculptures/56-960.f4b41e50.webp","1600":"/img/gallery/sculptures/56-1600.f4b41e50.webp"}},
  
  
  
  "gallery/sculptures/65":{"w":1280,"h":960,"color":"#282818","files":{"480":"/img/gallery/sculptures/65-480.fd840498.webp","960":"/img/gallery/sculptures/65-960.fd840498.webp","1200":"/img/gallery/sculptures/65-1200.fd840498.webp"}},
  "gallery/sculptures/75":{"w":1200,"h":1600,"color":"#584838","files":{"480":"/img/gallery/sculptures/75-480.d205455f.webp","960":"/img/gallery/sculptures/75-960.d205455f.webp","1200":"/img/gallery/sculptures/75-1200.d205455f.webp"}},
  "gallery/sculptures/77":{"w":853,"h":1280,"color":"#e8c888","files":{"480":"/img/gallery/sculptures/77-480.ba18f491.webp","853":"/img/gallery/sculptures/77-853.ba18f491.webp"}},
  "gallery/sculptures/78":{"w":3120,"h":4160,"color":"#b8b8b8","files":{"480":"/img/gallery/sculptures/78-480.5bd76323.webp","960":"/img/gallery/sculptures/78-960.5bd76323.webp","1600":"/img/gallery/sculptures/78-1600.5bd76323.webp"}},
  "gallery/sculptures/80":{"w":4160,"h":3120,"color":"#585858","files":{"480":"/img/gallery/sculptures/80-480.cbf7280c.webp","960":"/img/gallery/sculptures/80-960.cbf7280c.webp","1600":"/img/gallery/sculptures/80-1600.cbf7280c.webp"}},
  "gallery/sculptures/84":{"w":1944,"h":2592,"color":"#989878","files":{"480":"/img/gallery/sculptures/84-480.1e9b76d3.webp","960":"/img/gallery/sculptures/84-960.1e9b76d3.webp","1600":"/img/gallery/sculptures/84-1600.1e9b76d3.webp"}},
  "gallery/sculptures/86":{"w":2592,"h":1944,"color":"#588828","files":{"480":"/img/gallery/sculptures/86-480.4f0cfaf4.webp","960":"/img/gallery/sculptures/86-960.4f0cfaf4.webp","1600":"/img/gallery/sculptures/86-1600.4f0cfaf4.webp"}},
  "gallery/sculptures/9":{"w":1080,"h":1440,"color":"#f8f8f8","files":{"480":"/img/gallery/sculptures/9-480.99539827.webp","960":"/img/gallery/sculptures/9-960.99539827.webp"}},
  "gallery/wall_murals/28":{"w":640,"h":480,"color":"#787878","files":{"480":"/img/gallery/wall_murals/28-480.95f2409e.webp","640":"/img/gallery/wall_murals/28-640.95f2409e.webp"}},
  "gallery/water_fountains/16":{"w":1600,"h":900,"color":"#f8f8f8","files":{"480":"/img/gallery/water_fountains/16-480.ad944333.webp","960":"/img/gallery/water_fountains/16-960.ad944333.webp","1600":"/img/gallery/water_fountains/16-1600.ad944333.webp"}},
  "gallery/water_fountains/20":{"w":1269,"h":981,"color":"#888898","files":{"480":"/img/gallery/water_fountains/20-480.d62797ad.webp","960":"/img/gallery/water_fountains/20-960.d62797ad.webp","1200":"/img/gallery/water_fountains/20-1200.d62797ad.webp"}},
  "gallery/other_products/10":{"w":1600,"h":1462,"color":"#b8b4b0","files":{"480":"/img/gallery/other_products/10-480.poster.webp","960":"/img/gallery/other_products/10-960.poster.webp","1600":"/img/gallery/other_products/10-1600.poster.webp"}}}

export const images = { ...studioImages, ...clientImages }
