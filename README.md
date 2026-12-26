# New York Art Deco Tour

[Explore 20 landmarks](https://apriljp.github.io/new-york-art-deco-tour/) · [Watch the night film](https://apriljp.github.io/new-york-art-deco-tour/#film) · [Open the silent MP4](https://apriljp.github.io/new-york-art-deco-tour/tour.mp4)

[![The stainless steel crown of the Chrysler Building over Midtown at night](skyline.jpg)](https://apriljp.github.io/new-york-art-deco-tour/)

Take a closer look at the [Chrysler Building’s crown](https://apriljp.github.io/new-york-art-deco-tour/#building-1), the neon wrapped around [Radio City Music Hall](https://apriljp.github.io/new-york-art-deco-tour/#building-3) or the gilded figures above the doors of [Brooklyn Central Library](https://apriljp.github.io/new-york-art-deco-tour/#building-19). The map covers Manhattan, Brooklyn and the Bronx.

## Exploring the map

Select a numbered pin or search the directory by name, street, architect or year. The address bar updates with a link to the current landmark.

- Drag to orbit, scroll or pinch to zoom, and double-click or double-tap a detail to inspect it.
- Switch between Full view, Street, Detail and Aerial. Try the same view at night, dusk and in daylight.
- Use WASD to move, Q and E to descend and rise, the arrow keys to switch landmarks and Escape to return to the map.

## New York at night

The silent 62-second film starts at the Chrysler Building and continues to Radio City Music Hall, 30 Rockefeller Plaza, the American Radiator Building, the New Yorker Hotel, 70 Pine Street and Brooklyn Central Library. It ends above the Empire State Building. Choose **Explore in 3D** during playback to visit the current stop.

## About the models

The landmarks are individual 3D interpretations based on architectural records and photographs. Some dimensions, ornamental details and less visible façades are estimated. NYC Open Data supplies street geometry and 9,352 surrounding building footprints. The viewer simplifies the skyline and adjusts nearby buildings to keep sight lines open. Traffic, people and storefronts are staged.

[Landmark references and map credits](CREDITS.md) · [Third-party notices](LICENSES.txt)

## Running locally

The repository root is a complete static site. Run `python3 -m http.server 4173 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:4173) in a WebGL 2 browser.

[Download the editable project](source.zip) for the Three.js source modules, Blender export tools, film camera paths and build instructions. Copy the published `tour.mp4` into the extracted `public` folder for local playback without rendering the film again.
