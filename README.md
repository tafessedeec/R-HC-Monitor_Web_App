# Field Monitor (supervisor only)

Open `index.html` through its https link (GitHub Pages) and enter a **Supervisor** code from the sheet "IR and HC Enumerator Access" (Role = Supervisor).

- Map: enumerators (green = working live within 5 min, amber = idle 5 to 30 min, red = not seen for more than 30 min), submitted HC and IR profiles, and the command area.
- **Add command area**: KML, KMZ, GeoJSON (.geojson, .json), Shapefile (.zip with .shp, .shx, .dbf, .prj; UTM coordinates are converted), CSV (latitude and longitude columns) or a 3D model (.glb, stored but not drawn).
- **Download map (PNG) for the report**: saves a map with the boundary, markers and a legend, and also stores it in the HC and IR folders for the next automatic report.
- **KML for Google Earth**: boundary, profiles and enumerator positions, openable in Google Earth (web or Pro) and Google My Maps.
- Edit `config.js` and paste the same `serverUrl` as in the field apps. Add a Google Maps key in `googleMapsKey` to use Google Maps (see Project_Server_SETUP.md, section 9); without it the monitor uses OpenStreetMap.
