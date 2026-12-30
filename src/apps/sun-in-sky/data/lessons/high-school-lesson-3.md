# Astronomical Investigation: Testing the Model Against Reality

A vertical stick casts a shadow. From the stick's height and the shadow's length:

**h = arctan(height / shadow length)**

## Plan

1. Put a straight stick upright on level ground. Check it with a plumb line.
2. Press **Here**, then **Now**. The app shows the sun for your place and this moment.
3. Every 30 minutes, mark the tip of the shadow and record the clock time.
4. Compare your altitudes with the app's.

Never look directly at the sun.

## Solar time is not clock time

Your shortest shadow will probably not be at 12:00. Three things shift it:

- your longitude within your time zone (4 minutes per degree)
- daylight saving time (usually 1 hour)
- the **equation of time**, up to about 16 minutes, from Earth's tilt and oval orbit

[Show the year with clock time](app:planet=Earth&view=year&clock=mean)

## Error analysis

Compute the mean and standard deviation of (measured − predicted). Separate random error (reading the shadow tip, which is blurred because the sun is a disk) from systematic error (a leaning stick or sloping ground).

## Refraction

The air bends light so the sun looks higher than it is. Bennett's formula gives the correction in **arcminutes** from the apparent altitude h in degrees:

**R = cot(h + 7.31 / (h + 4.4))**

where the argument of cot is in degrees. At the horizon R ≈ 34′ (0.57°); at 45° it is about 1′. The app does not include refraction. Can your stick detect it?
