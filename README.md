<div align="center">

<a href="https://bigo47025.github.io/disney-movie-night-picker/"><img src="docs/hero.png" alt="Disney Movie Night Picker screenshot" width="100%"></a>

# Disney Movie Night Picker

**Filter the list, spin the wheel, and get a film for tonight.**

<a href="https://bigo47025.github.io/disney-movie-night-picker/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-facc15?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="Canvas" src="https://img.shields.io/badge/Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/disney-movie-night-picker/)

</div>

Pick a Disney or Pixar film for family movie night. Filter 76 features by mood, runtime, age rating, and decade, then spin the wheel. Mark films you’ve already seen; the list stays on this device.

Unofficial fan project, not affiliated with The Walt Disney Company.

## Features

- Filter by **mood**, **runtime** (under 90, 90–110, or over 110 minutes), **MPAA rating** (G, PG, or not rated), and **decade**
- Hide films already on your seen list
- **Spin the wheel** for a random pick from the filtered set
- Save a **seen it** list in local storage

## Privacy

The seen list stays in this browser. There is no account and no server.

## Tech

- JavaScript
- HTML5 Canvas
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/disney-movie-night-picker.git
cd disney-movie-night-picker
```

No build step and no packages.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

## Project structure

```text
disney-movie-night-picker/
├── assets/
│   ├── css/  # styles
│   │   └── styles.css  # The page
│   └── js/  # app code
│       └── app.js  # The page
├── data/  # data files the app reads
│   └── films.json  # Film year, runtime, rating, studio, and mood tags
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   └── home.png  # Screenshot used in this README
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── tests/  # Data checks, headless Chrome tests, and the screenshot script
│   ├── browser.test.js
│   ├── data.test.js
│   └── shots.js
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
└── README.md
```

## Credits and sources

### Film data sources

Year and theatrical runtime come from each film’s English Wikipedia infobox. MPAA ratings come from [Wikidata property P1657](https://www.wikidata.org/wiki/Property:P1657). Title lists started from Wikipedia’s [Walt Disney Animation Studios films](https://en.wikipedia.org/wiki/List_of_Walt_Disney_Animation_Studios_films) and [Pixar films](https://en.wikipedia.org/wiki/List_of_Pixar_films).

Mary Poppins (1964) was released before the MPAA rating system began in 1968, so it is listed as not rated. Mood tags are simple editorial labels (music, funny, adventure, and so on) to help you filter, not official genres.

The full list is in [`data/films.json`](data/films.json).

## License

Released under the [MIT License](LICENSE).

MIT. See [LICENSE](LICENSE).
