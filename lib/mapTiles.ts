// Basemap used by every Leaflet map in the app.
//
// CARTO's keyless basemaps.cartocdn.com tiles now render an "API KEY REQUIRED"
// watermark, so the default is OpenStreetMap's standard layer, which needs no key.
// To switch provider without a code change (for example back to CARTO with a key),
// set NEXT_PUBLIC_MAP_TILE_URL and NEXT_PUBLIC_MAP_TILE_ATTRIBUTION and redeploy.
export const MAP_TILE_URL =
  process.env.NEXT_PUBLIC_MAP_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'

export const MAP_TILE_ATTRIBUTION =
  process.env.NEXT_PUBLIC_MAP_TILE_ATTRIBUTION ||
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

export const MAP_TILE_MAX_ZOOM = 19
