# Utility Vision | Leadership presentation

The standalone **Utility Vision.html** opens directly in a desktop browser. All fonts, maps, images, scripts and styles travel with that file. No server or account is required. Use a landscape display for the 16:9 stage.

## Five-minute run of show

| Slide | Time | Presenter action |
| --- | --- | --- |
| 1. Vision | 0:00–0:45 | Let the site network appear. Introduce the idea of serving the next company. |
| 2. Current product | 0:45–1:30 | Click Dashboard and Client Portal to follow a daily report. Save the screen galleries for questions. |
| 3. Architecture | 1:30–2:25 | Switch to Future SaaS, compare company workspaces, then onboard Company 4. Click Super Admin for its proposed responsibilities. |
| 4. Subscriptions | 2:25–3:15 | Show the software configuration, then choose Client service subscriptions and Thermal. Open the assessment if useful. |
| 5. Connected operations | 3:15–4:10 | Start the Block J simulation. It reaches client publication in about 23 seconds. Pause, step or replay as needed. |
| 6. Roadmap and decisions | 4:10–5:00 | Choose Project 1B to explain the drone dependency. Advance once more within slide 6 to ask for the three decisions. |

## Controls

Use the arrows or Page Up and Page Down to navigate. Press 1–6 to jump to a slide. The arrows cycle images while a gallery is open. Escape closes a panel. F toggles fullscreen, O opens the overview, N displays notes and ? lists shortcuts. The notes panel appears on the same screen as the presentation, so it is visible to anyone watching that screen. Turn it off before sharing when appropriate. The deck respects the device’s reduced-motion preference.

## Rebuild

With Node.js 22 or later, run `npm ci` followed by `npm run build`. This regenerates **Utility Vision.html** next to this file. To edit the narrative or simulated data, change `src/data.json`. React components are in `src/main.tsx`, styles in `src/style.css` and the offline packaging step in `build.mjs`. The package lock pins build dependencies.

## Scope and assets

The company examples, licensing inputs, service previews, inspections and Block J workflow are local illustrations. Selections reset when their slide is remounted. No customer record, authorization setting or subscription changes. No price, sales forecast or delivery date is committed.

The 24 product screenshots come from the supplied UI reference folders. The leaf logo comes from the supplied brand image. The opening network is a conceptual illustration. The closing uses the same aerial scene. The Leaflet view uses a local snapshot of the Tupelo overlay from the [client map](https://uv-client.vercel.app/portal/map), with Esri World Imagery and 19 block shapes taken from the prototype’s visible map overlay. The geometry in `src/blocks.json` uses image coordinates, not surveyed positions. The [mobile map prototype](https://uv-mobile.vercel.app/map) appears in the map gallery. Survey shading and heat spots are simulated. No live map tile requests or inspection services are needed.

## Aerial image

The built-in ImageGen tool created `assets/aerial.png` with the following prompt.

Use case: photorealistic-natural. Asset type: Ultra widescreen 16:9 cinematic establishing photograph for a premium enterprise keynote. An extraordinary large scale photovoltaic solar farm at the forest edge of rolling rural hills, shot from a drone high up at an oblique angle looking out toward a low, brilliant burnt-orange sun near the upper right on the horizon. Atmospheric late dusk, a very narrow breathtaking slice of pale amber sky and smoky mountain ridges across the upper fifth of the frame. Foreground is full of richly detailed, beautifully straight parallel deep graphite-blue solar panel rows, sweeping diagonally from bottom right to top left with thin highlights of warm reflected sun streaking across the array on the right, narrow pale gravel access roads forming angular block boundaries. The solar farm dominates the RIGHT two thirds, extending into distance as separate clusters. Left third falls into deep near-black natural tree shadows as negative space. Photographic realism, expensive restrained dark moody cinematic grade, sharply resolved panel texture, crisp geometry, cinematic scale, subtle atmospheric haze, no decorative elements, no people, no lettering, no watermark, no graphics, no lines drawn over the photo, no logo. Full bleed landscape.
