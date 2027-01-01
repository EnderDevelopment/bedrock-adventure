# TV Screen Texture Design Note

The TV block uses the material texture key `tv_screen`, which resolves to
`textures/blocks/tv_screen.png` in `YouTube_TV_RP/textures/blocks/`.

## Add the PNG by hand
Create a PNG file at:

    YouTube_TV_RP/textures/blocks/tv_screen.png

Suggested design:
- 16x16 pixels (or 32x32 for more detail).
- Dark bezel border (2 px, color ~#1a1a1a) around the edges.
- Screen area with a YouTube-style layout: red play-button bar
  (#ff0000) on a near-black (#111111) background, with a lighter
  gray (#cccccc) thumbnail row to hint at a video list.
- Save as PNG, no transparency needed (render method is opaque).

## Update terrain_texture
`YouTube_TV_RP/textures/terrain_texture.json` maps the key:

    "tv_screen": { "textures": "textures/blocks/tv_screen" }

Until the PNG is added, the game falls back to a missing-texture
appearance; place the PNG to see the custom design.
