<div align="center">

![Disney Movie Night Picker on a phone, with filters and a colorful spin wheel](docs/home.png)

[![Live](https://img.shields.io/badge/Live_app-GitHub_Pages-ffd56a?style=flat-square&labelColor=2a1570)](https://bigo47025.github.io/disney-movie-night-picker/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square&labelColor=2a1570)](LICENSE)

</div>

# Disney Movie Night Picker

Pick a Disney or Pixar film for family movie night. Filter 76 features by mood, runtime, age rating, and decade, then spin the wheel. Mark films you’ve already seen; the list stays on this device.

**[Open the live app](https://bigo47025.github.io/disney-movie-night-picker/)**

Unofficial fan project, not affiliated with The Walt Disney Company.

## What you can do

- Filter by **mood**, **runtime** (under 90, 90–110, or over 110 minutes), **MPAA rating** (G, PG, or not rated), and **decade**
- Hide films already on your seen list
- **Spin the wheel** for a random pick from the filtered set
- Save a **seen it** list in local storage

## Film data sources

Year and theatrical runtime come from each film’s English Wikipedia infobox. MPAA ratings come from [Wikidata property P1657](https://www.wikidata.org/wiki/Property:P1657). Title lists started from Wikipedia’s [Walt Disney Animation Studios films](https://en.wikipedia.org/wiki/List_of_Walt_Disney_Animation_Studios_films) and [Pixar films](https://en.wikipedia.org/wiki/List_of_Pixar_films).

Mary Poppins (1964) was released before the MPAA rating system began in 1968, so it is listed as not rated. Mood tags are simple editorial labels (music, funny, adventure, and so on) to help you filter, not official genres.

The full list is in [`films.json`](films.json).

## Privacy

The seen list stays in this browser. There is no account and no server.

## Run it yourself

No build step and no packages.

```bash
git clone https://github.com/Bigo47025/disney-movie-night-picker
cd disney-movie-night-picker
python3 -m http.server 8000     # then open http://localhost:8000
```

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The page |
| `films.json` | Film year, runtime, rating, studio, and mood tags |
| `docs/home.png` | Screenshot used in this README |
| `tests/` | Data checks, headless Chrome tests, and the screenshot script |

## License

MIT. See [LICENSE](LICENSE).
