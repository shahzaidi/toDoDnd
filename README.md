Fix react-scripts Issue (ONLY if your package.json contains "react-scripts": "0.0.0")

Open your package.json and check this line:

"react-scripts": "0.0.0"

<!-- Step 1 — Uninstall incorrect version -->

npm uninstall react-scripts

<!-- Step 2 — Install correct version (5.0.1) -->

npm install react-scripts@5.0.1

<!-- Step 3 — Start the project -->

npm start
