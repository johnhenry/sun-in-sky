# Sun in Sky

See how latitude, date and axial tilt set the path of the sun. Live at https://sun-in-sky.johnhenry.me.

## Features

- **Day view**: the sun's altitude through a day, with twilight bands, exact sunrise, sunset and day length, and the compass direction of the sun
- **Year view**: the noon and midnight altitude for every day of the year
- **3D view**: the planet, its tilted axis and your location, with either the sun or the planet held still
- **Planets**: all eight, including backwards-spinning Venus and Uranus and Mercury's two-year day
- **Learn**: twelve short lessons whose buttons set up the app
- **Challenge**: a 30-question quiz and 23 badges
- **AR Sun Finder** (phones, experimental): points at the real sun over the camera view

Keyboard: Left and Right step time, Up and Down change latitude (hold Shift for bigger steps), Space plays, D switches view, Y changes the altitude scale, Esc closes a panel.

## Accuracy

Earth's sun position uses the Astronomical Almanac low-precision formulae (about 0.01°), including the elliptical orbit and equation of time. Not modelled: atmospheric refraction, the width of the solar disk and local horizons. Other planets are drawn with circular orbits.

The AR Sun Finder also depends on your phone's compass, which reads magnetic north and can be off by several degrees or more. The camera's field of view is assumed, so the on-screen marker is approximate.

## Development

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run lint
npm run build    # into dist/
```

| Path | Contents |
|---|---|
| `src/apps/sun-in-sky/solar.js` | Solar maths |
| `src/apps/sun-in-sky/components/` | Graph and controls |
| `src/apps/sun-in-sky/data/lessons/` | Student lessons (Markdown) and quiz (JSON) |
| `src/shared/` | Panels, badges and storage |
| `test/` | Vitest tests |

To add a button to a lesson, link to `app:` with any of `planet`, `latitude`, `tilt`, `date` (`mar`, `jun`, `sep`, `dec`), `time` (`midnight`, `morning`, `noon`, `evening`), `view`, `frame`, `clock=mean` and `play=1`:

```markdown
[Go to the Arctic Circle](app:latitude=66.6&date=jun&time=midnight)
```

Publish a committed build with `./deploy.sh` (see [docs/deployment.md](docs/deployment.md)).

## For teachers

Guides, activities and full lesson plans are in [docs/](docs/README.md).

## Credits

Coastlines in the 3D view are from [Natural Earth](https://www.naturalearthdata.com/) (public domain). MIT licence, see [LICENSE](LICENSE).
