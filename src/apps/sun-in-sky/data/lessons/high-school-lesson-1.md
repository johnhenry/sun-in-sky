# Celestial Mechanics: The Solar Altitude Formula

The app computes the sun's altitude *h* from three angles:

**sin h = sin φ · sin δ + cos φ · cos δ · cos H**

- φ is your latitude
- δ is the solar declination
- H is the hour angle: 0° at solar noon, changing 15° per hour on Earth

## Where it comes from

Write two unit vectors in Earth's equatorial frame: your zenith, (cos φ, 0, sin φ), and the direction of the sun, (cos δ cos H, cos δ sin H, sin δ). The cosine of the angle between them is their dot product, and altitude is 90° minus that angle.

## Test it

[45° north, Jun Solstice, noon](app:planet=Earth&latitude=45&view=day&date=jun&time=noon)

Calculate *h* yourself with δ from the stats bar, then compare.

## Special cases

1. Set H = 0 and show that h = 90° − |φ − δ|.
2. Set h = 0 and derive the sunrise hour angle: **cos H₀ = −tan φ · tan δ**, so daylight = (2 / 15°) · arccos(−tan φ tan δ) hours.
3. What happens when |tan φ tan δ| > 1?

[Check a case where there is no solution](app:latitude=75&view=day&date=jun)

## The declination itself

sin δ = sin ε · sin λ, where ε is the tilt (23.44°) and λ is the sun's ecliptic longitude: 0° at the March equinox, 90° at the June solstice. For Earth the app includes the small changes of speed caused by the elliptical orbit. A common shortcut, δ ≈ 23.44° · sin(360° (n − 81) / 365), can be wrong by more than 1.5°.

## Limits of the model

No atmospheric refraction (about 0.5° at the horizon), a point-sized sun (the real disk is 0.5° wide) and flat, sea-level horizons.
