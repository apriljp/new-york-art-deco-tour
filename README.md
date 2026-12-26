# New York Art Deco Tour

[Explore 20 landmarks](https://apriljp.github.io/new-york-art-deco-tour/) · [Watch the night film](https://apriljp.github.io/new-york-art-deco-tour/#film) · [Open the silent MP4](https://apriljp.github.io/new-york-art-deco-tour/tour.mp4)

[![The stainless steel crown of the Chrysler Building over Midtown at night](skyline.jpg)](https://apriljp.github.io/new-york-art-deco-tour/)

Take a closer look at the [Chrysler Building’s crown](https://apriljp.github.io/new-york-art-deco-tour/#building-1), the neon wrapped around [Radio City Music Hall](https://apriljp.github.io/new-york-art-deco-tour/#building-3) or the gilded figures above the doors of [Brooklyn Central Library](https://apriljp.github.io/new-york-art-deco-tour/#building-19). The map covers Manhattan, Brooklyn and the Bronx.

## Exploring the map

Select a numbered pin or search the directory by name, street, architect or year. The address bar updates with a link to the current landmark.

- Drag to orbit, scroll or pinch to zoom, and double-click or double-tap a detail to inspect it.
- Choose Overview, Street, Detail or Roof. Use Walk to explore at street level, or 360° to circle the building. Compare Day, Sunset, Dusk and Night.
- Choose **Detail** to see the Chrysler Building’s steel eagle, the clock at 570 Lexington Avenue or the sculpted panel above the entrance to 500 Fifth Avenue.
- Choose **Roof** at Radio City Music Hall for the rooftop garden or at the Bronx County Courthouse to look into its central courtyard.
- Use WASD to move, or drag the on-screen joystick in Walk mode on a phone. Press C for a clear view and M for the city map. Outside Walk mode, the arrow keys switch landmarks.

## New York at night

Choose **Film** inside Explore 3D for a short camera move at any of the 20 landmarks. **Watch tour** plays the full film.

The silent 62-second film starts at the Chrysler Building and continues to Radio City Music Hall, 30 Rockefeller Plaza, the American Radiator Building, the New Yorker Hotel, 70 Pine Street and Brooklyn Central Library. It ends above the Empire State Building. Choose **Explore in 3D** during playback to visit the current stop.

The interactive scenes and most shots in the film use Three.js. The close-ups of the Chrysler and American Radiator crowns were rendered in Unreal Engine 5.9. A separate finishing pass adds color grading, highlight glow and film grain.

## About the models

The landmarks are individual 3D interpretations based on architectural records and photographs. Some dimensions, ornamental details and less visible façades are estimated. The surrounding city draws on 15,819 building footprints and 7,868 street-tree locations from NYC Open Data. The tree survey dates to 2015. The viewer simplifies the skyline and adjusts nearby buildings to keep sight lines open. Traffic, people, storefronts and the blocks immediately around each landmark are staged.

[Landmark references and map credits](CREDITS.md) · [Third-party notices](LICENSES.txt)

## Running locally

The repository root is a complete static site. Run `python3 -m http.server 4173 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:4173) in a WebGL 2 browser.

[Download the editable project](source.zip) for the Three.js source modules, Blender export tools, film camera paths and build instructions. Copy the published `tour.mp4` into the extracted `public` folder for local playback without rendering the film again.
