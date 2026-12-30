# High School Lesson Plans: Sun in Sky Application
## Grades 9-12 | Physics, Earth Science, Astronomy, Environmental Science

---

## Lesson 1: Celestial Mechanics - Deriving the Solar Altitude Formula

### Grade Level & Course
**Grades:** 11-12
**Courses:** Physics, Astronomy, Advanced Mathematics
**Duration:** 90 minutes (block schedule) or 2 class periods
**Prerequisites:** Trigonometry, basic spherical geometry concepts

### NGSS Standards Alignment
- **HS-ESS1-4:** Use mathematical representations to predict phenomena related to Earth's motion
- **HS-PS2-4:** Use mathematical representations of Newton's Law of Gravitation
- **NGSS Practices:** Mathematical and computational thinking, using mathematics to represent physical phenomena

### Learning Objectives
By the end of this lesson, students will be able to:
1. **Derive** the solar altitude formula from first principles using spherical trigonometry
2. **Apply** coordinate system transformations (equatorial to horizon systems)
3. **Analyze** the mathematical relationship between latitude, declination, and hour angle
4. **Verify** theoretical predictions using the Sun in Sky application
5. **Evaluate** the physical significance of each term in the altitude equation

### Materials Needed
- Sun in Sky application (one device per student or pair)
- Graphing calculators or computer algebra systems (Desmos, GeoGebra)
- Scientific notebooks for derivations
- Celestial sphere models or diagrams
- Unit circle reference sheets
- Protractors and compasses for geometric constructions

### Scientific Concepts & Mathematical Foundations

#### Core Formula
The solar altitude equation is the fundamental relationship in positional astronomy:

**sin(h) = sin(φ)sin(δ) + cos(φ)cos(δ)cos(H)**

Where:
- **h** = altitude angle (0° = horizon, 90° = zenith, negative = below horizon)
- **φ** = observer's latitude (-90° to +90°, positive north)
- **δ** = solar declination (-23.4° to +23.4° for Earth)
- **H** = hour angle = 15° × (hour - 12) in degrees

#### Supporting Equations

**Solar Declination:**
```
δ = ε × sin(2π/365 × (D - 81))
```
- ε = axial tilt (23.4° for Earth)
- D = day of year (1-365)
- 81 = offset to vernal equinox (March 21)

**Hour Angle:**
```
H = 15° × (LST - 12)
```
- LST = Local Solar Time in hours
- 15° per hour (360°/24h = 15°/h)
- H = 0° at solar noon, positive afternoon, negative morning

#### Coordinate Systems

**Horizon System** (observer-centered):
- Altitude (h): angle above horizon
- Azimuth (A): compass bearing (not used in this lesson)

**Equatorial System** (Earth-centered):
- Declination (δ): celestial latitude
- Hour angle (H): time-based longitude

### Introduction (15 minutes)

**Real-World Hook:**
"Architects designing the Burj Khalifa in Dubai needed to calculate exact sun angles to minimize cooling costs in the world's tallest building. Solar engineers at Tesla's Gigafactory must optimize panel angles for maximum energy capture. Both use the exact formula we're deriving today."

**Engage Students:**
1. **Question:** "If you're at 45°N latitude on the summer solstice at noon, can you predict the sun's altitude without looking it up?"
2. **Challenge:** "By the end of class, you'll be able to calculate this in your head using our derived formula."

**Present the Problem:**
Show students the Sun in Sky app with various configurations. Ask:
- "What mathematical pattern connects latitude, time, and sun position?"
- "How do we transform between Earth's rotation (equatorial system) and what we see (horizon system)?"

### Main Activity (50 minutes)

#### Part 1: Geometric Derivation (25 minutes)

**Step 1: Understanding the Celestial Sphere**
1. Draw the celestial sphere with:
   - Celestial equator (projection of Earth's equator)
   - Observer's meridian (north-south line through zenith)
   - Horizon plane
   - Zenith point (directly overhead)

2. Label key angles:
   - Latitude (φ) = angle from equator to observer
   - Declination (δ) = sun's angle from celestial equator
   - Hour angle (H) = time-based rotation angle

**Step 2: Spherical Triangle Construction**
Identify the spherical triangle with vertices:
- **Z** (Zenith)
- **P** (North Celestial Pole)
- **S** (Sun's position)

**Step 3: Apply Spherical Law of Cosines**
For a spherical triangle with sides a, b, c and angle C:
```
cos(c) = cos(a)cos(b) + sin(a)sin(b)cos(C)
```

**Step 4: Substitute Astronomical Quantities**
- Side ZP (zenith to pole) = 90° - φ (co-latitude)
- Side PS (pole to sun) = 90° - δ (co-declination)
- Side ZS (zenith to sun) = 90° - h (zenith distance)
- Angle at P = H (hour angle)

**Step 5: Derive the Formula**
```
cos(90° - h) = cos(90° - φ)cos(90° - δ) + sin(90° - φ)sin(90° - δ)cos(H)

sin(h) = sin(φ)sin(δ) + cos(φ)cos(δ)cos(H)
```

**Student Work:**
Students work in pairs to complete each step, drawing diagrams and showing all algebraic manipulations.

#### Part 2: Special Cases Analysis (15 minutes)

**Case 1: Solar Noon (H = 0°)**
```
sin(h_noon) = sin(φ)sin(δ) + cos(φ)cos(δ)cos(0°)
sin(h_noon) = sin(φ)sin(δ) + cos(φ)cos(δ)
```

**Simplification for equinox (δ = 0°):**
```
sin(h_noon) = cos(φ)
h_noon = 90° - φ
```
Result: At equinox noon, altitude = 90° minus your latitude

**Case 2: Sunrise/Sunset (h = 0°)**
```
0 = sin(φ)sin(δ) + cos(φ)cos(δ)cos(H)
cos(H_rise/set) = -tan(φ)tan(δ)
```

**Daylight duration:**
```
Daylight hours = (2/15°) × arccos(-tan(φ)tan(δ))
```

**Case 3: Polar Regions**
When |φ| > 90° - |δ|, the sun never sets (midnight sun) or never rises (polar night)

#### Part 3: Computational Verification (10 minutes)

**Algorithm Implementation:**
Students write pseudocode or actual code:

```python
import math

def solar_altitude(latitude_deg, declination_deg, hour):
    lat_rad = math.radians(latitude_deg)
    dec_rad = math.radians(declination_deg)
    hour_angle_rad = math.radians(15 * (hour - 12))

    sin_altitude = (math.sin(lat_rad) * math.sin(dec_rad) +
                   math.cos(lat_rad) * math.cos(dec_rad) *
                   math.cos(hour_angle_rad))

    altitude_deg = math.degrees(math.asin(sin_altitude))
    return altitude_deg

# Test case: 45°N, June solstice (δ = 23.4°), noon
print(solar_altitude(45, 23.4, 12))  # Should give ~68.45°
```

**Verification with Sun in Sky:**
1. Set app to: Latitude = 45°, June Solstice, Noon
2. Compare computed value with app display
3. Repeat for 5 different configurations
4. Calculate percent error for each

### Assessment (20 minutes)

#### Formative Assessment (During Class)
**Concept Checks:**
1. "Why does the altitude formula use sine instead of cosine?"
2. "What would happen to the formula if Earth had no axial tilt?"
3. "Sketch how the hour angle changes from sunrise to sunset."

#### Summative Assessment (Problem Set)

**Part A: Theoretical Questions (40 points)**

1. **Derivation Challenge (15 pts):** Re-derive the solar altitude formula starting from the spherical law of cosines. Show all steps and explain the physical meaning of each substitution.

2. **Special Cases (10 pts):**
   - Prove that at the equator (φ = 0°), the maximum altitude equals 90° - δ
   - Show that at the North Pole (φ = 90°), altitude = δ for all hours

3. **Critical Analysis (15 pts):** The formula assumes a spherical Earth and point-source sun. Research and explain three real-world effects not captured by this model (atmospheric refraction, Earth's ellipticity, solar disk diameter). Quantify each effect's magnitude.

**Part B: Computational Problems (40 points)**

4. **Solar Noon Calculations (10 pts):**
   Calculate solar altitude at noon for:
   - Miami, FL (25.8°N) on winter solstice
   - Anchorage, AK (61.2°N) on summer solstice
   - Singapore (1.3°N) on vernal equinox

5. **Daylight Duration (15 pts):**
   Derive the formula for daylight hours: 2/15 × arccos(-tan(φ)tan(δ))
   Use it to calculate daylight hours for:
   - 40°N on June 21 (δ = 23.4°)
   - 60°N on December 21 (δ = -23.4°)
   - Compare with Sun in Sky app values

6. **Sunrise Time Problem (15 pts):**
   At what time does sunrise occur at 35°N latitude on the spring equinox?
   Set up the equation, solve for H, convert to clock time, and verify with the app.

**Part C: Data Analysis (20 points)**

7. **Experimental Verification (20 pts):**
   Using the Sun in Sky app:
   - Choose any latitude between 30°-60°
   - Record altitude values at 6am, 9am, noon, 3pm, 6pm for summer solstice
   - Calculate theoretical values using your derived formula
   - Create a table comparing predicted vs. app values
   - Calculate root mean square error (RMSE)
   - Graph both datasets on the same axes with error bars

### Extension Activities

#### For Advanced Students

**1. Vector Derivation Alternative (College Level)**
Derive the altitude formula using vector dot products:
- Position vector to sun: **r_s**
- Zenith vector: **z**
- Show that: sin(h) = **z** · **r_s**
- Express in terms of φ, δ, H

**2. Numerical Methods Challenge**
Write a program to find sunrise/sunset times to the nearest second:
- Use bisection method or Newton-Raphson
- Input: latitude, declination
- Output: sunrise and sunset times
- Compare with analytical formula

**3. Research Project: Equation of Time**
Investigate why solar time differs from clock time:
- Study Earth's orbital eccentricity (e = 0.0167)
- Calculate the equation of time: E(t) = apparent solar time - mean solar time
- Graph E(t) throughout the year (creates an analemma)
- Propose modifications to the altitude formula to account for this effect

**4. Comparative Planetology**
Calculate and compare:
- Solar altitude patterns on Mars (tilt = 25.2°)
- Solar altitude patterns on Uranus (tilt = 97.8°)
- Design a presentation showing how extreme tilt affects habitability

#### Programming Challenge
**Sun Position API Development:**
Create a JavaScript library with functions:
```javascript
class SolarCalculator {
  constructor(latitude, longitude, axialTilt) { }

  getDeclination(dayOfYear) { }
  getAltitude(hour, dayOfYear) { }
  getSunriseTime(dayOfYear) { }
  getSunsetTime(dayOfYear) { }
  getDaylightDuration(dayOfYear) { }
  getSeasonalPattern() { }  // Returns yearly array
}
```

### Career Connections

**Astronomy & Space Science:**
- Planetarium software developers use these formulas for sky simulation
- Space mission planners calculate solar panel angles for spacecraft
- Radio astronomers predict when celestial objects are observable

**Engineering & Architecture:**
- Solar engineers optimize photovoltaic array positioning
- Architects design passive solar heating and daylighting systems
- Civil engineers calculate shadow patterns for urban planning

**Climate Science & Environmental Studies:**
- Climate modelers calculate solar insolation (energy received)
- Ecologists study how sun angles affect plant growth and ecosystems
- Renewable energy analysts forecast solar power generation

**Photography & Cinematography:**
- Photographers use sun angle calculations for golden hour planning
- Film location scouts predict lighting conditions for outdoor scenes

### Mathematical Components Summary

**Trigonometric Functions:**
- Sine, cosine functions and their inverses
- Angle conversions (degrees ↔ radians)
- Trigonometric identities (co-function relationships)

**Spherical Geometry:**
- Great circles on spheres
- Spherical triangles
- Spherical law of cosines

**Coordinate Transformations:**
- Equatorial system (celestial coordinates)
- Horizon system (observer coordinates)
- Rotation matrices (extension topic)

**Numerical Methods:**
- Root finding for sunrise/sunset
- Iterative approximation techniques
- Error analysis and validation

### Homework Assignment

**Due Next Class:**
1. Complete all assessment problems (Parts A, B, C)
2. Write a 1-page reflection: "How does understanding the altitude formula change your perspective on Earth's motion?"
3. Bring three questions about the derivation or applications

**Optional (Extra Credit):**
- Derive the azimuth formula (sun's compass direction)
- Create a visual presentation comparing Earth vs. Mars solar patterns
- Interview a solar engineer or architect about practical applications

---

## Lesson 2: Climate Science - Latitude, Seasons, and Global Energy Balance

### Grade Level & Course
**Grades:** 10-12
**Courses:** Earth Science, Environmental Science, Physics, Climate Science
**Duration:** 90 minutes (block schedule)
**Prerequisites:** Basic algebra, understanding of energy concepts

### NGSS Standards Alignment
- **HS-ESS2-2:** Analyze geoscience data to make the claim that changes in Earth's surface conditions cause changes in climate
- **HS-ESS2-4:** Use models to explain how variations in the flow of energy affect Earth's systems
- **HS-ESS3-5:** Analyze results from global climate models to describe how forecasts are made
- **NGSS Practices:** Analyzing and interpreting data, developing and using models

### Learning Objectives
By the end of this lesson, students will be able to:
1. **Quantify** the relationship between solar altitude and energy received per unit area
2. **Explain** why equatorial regions receive more annual solar energy than polar regions
3. **Calculate** solar insolation as a function of latitude and season
4. **Predict** global temperature patterns based on solar geometry
5. **Analyze** the connection between axial tilt and climate zones
6. **Evaluate** how planetary tilt affects habitability and seasonal extremes

### Materials Needed
- Sun in Sky application (individual or paired access)
- Spreadsheet software (Excel, Google Sheets) or graphing calculators
- Light meter or lux meter (if available)
- Flashlight and white paper (for angle demonstration)
- Temperature and solar irradiance datasets
- World climate zone maps
- Scientific calculators

### Scientific Concepts & Mathematical Foundations

#### Solar Insolation Formula
The energy received per unit area depends on the angle of incoming sunlight:

**I = I₀ × sin(h)**

Where:
- **I** = actual solar irradiance (W/m²)
- **I₀** = solar constant at top of atmosphere (1361 W/m² for Earth)
- **h** = solar altitude angle

**Physical Interpretation:**
- At zenith (h = 90°): I = I₀ (maximum energy)
- At horizon (h = 0°): I = 0 (sun setting/rising)
- At h = 30°: I = 0.5 × I₀ (half the energy density)

#### Daily Insolation Integration
Total energy received in one day:

**Q_daily = ∫(sunrise to sunset) I₀ × sin(h(t)) dt**

For practical calculations:
```
Q_daily ≈ I₀ × Σ[sin(h_i) × Δt]
```
Where we sum altitude values throughout daylight hours.

#### Annual Insolation by Latitude
The yearly average energy depends on:
1. Maximum sun altitude (varies with latitude)
2. Seasonal variation in declination
3. Daylight duration changes

**Equator (φ = 0°):**
- Consistent sun angles year-round
- Always ~12 hours daylight
- Minimal seasonal variation
- High total annual insolation

**Mid-latitudes (φ = 30°-60°):**
- Significant seasonal changes
- Summer: high altitude, long days
- Winter: low altitude, short days
- Moderate annual insolation

**Polar regions (φ > 66.6°):**
- Extreme seasonal variation
- Summer: 24-hour daylight (but low angles)
- Winter: 24-hour darkness
- Low total annual insolation

#### Lambert's Cosine Law
Energy spreading on a surface:

**E_surface = E_direct × sin(h)**

This explains why the same beam of sunlight delivers less energy per square meter at low angles.

**Demonstration:**
Hold a flashlight perpendicular to paper (h = 90°): bright circle
Hold at 30° angle (h = 30°): elongated ellipse with half the brightness

### Introduction (15 minutes)

**Real-World Connection:**
"Why is Antarctica covered in ice while the equator is tropical, even though Antarctica gets 24-hour sunlight in summer? The answer lies in solar geometry and energy calculations we're about to explore."

**Engage:**
Show global temperature map and solar irradiance map side-by-side.

**Questions:**
1. "What patterns do you notice?"
2. "Why aren't the poles warm even during midnight sun?"
3. "How does sun angle affect temperature?"

**Demonstration:**
Use flashlight and paper:
- Shine perpendicular: measure area of illumination
- Shine at 30°: measure area (should be ~2× larger)
- Same energy spread over larger area = less energy per unit area

### Main Activity (55 minutes)

#### Part 1: Quantifying Solar Energy (20 minutes)

**Activity 1A: Altitude vs. Irradiance Relationship**

Students create a data table using Sun in Sky app:

| Latitude | Date | Solar Noon Altitude (h) | sin(h) | Relative Irradiance |
|----------|------|------------------------|--------|---------------------|
| 0° | Jun 21 | | | |
| 0° | Dec 21 | | | |
| 23.4° | Jun 21 | | | |
| 23.4° | Dec 21 | | | |
| 45° | Jun 21 | | | |
| 45° | Dec 21 | | | |
| 66.6° | Jun 21 | | | |
| 66.6° | Dec 21 | | | |
| 90° | Jun 21 | | | |
| 90° | Dec 21 | | | |

**Calculations:**
1. Record altitude from app
2. Calculate sin(h) using calculator
3. Relative Irradiance = sin(h) × 100%
4. Plot altitude vs. latitude for both dates
5. Plot irradiance vs. latitude for both dates

**Questions:**
- Which latitude has the most consistent irradiance year-round?
- Which latitude has the greatest seasonal variation?
- Why is the North Pole cold even with 24-hour sunlight in summer?

#### Part 2: Daily Energy Budget (20 minutes)

**Activity 2A: Calculating Total Daily Insolation**

Students will numerically integrate solar energy for one day:

**Procedure:**
1. Choose latitude: 40°N
2. Choose date: Summer solstice (Jun 21)
3. Using Sun in Sky app, record altitude every hour from sunrise to sunset
4. Calculate energy contribution each hour: E_i = sin(h_i)
5. Sum total: Q_daily = Σ E_i
6. Multiply by I₀ to get actual energy: Q_daily × 1361 W/m²

**Sample Calculation Template:**

```
Location: 40°N, June 21 (δ = 23.4°)

Time | Altitude (h) | sin(h) | Energy (W/m²)
-----|-------------|--------|---------------
6am  | 5.2°        | 0.091  | 124
7am  | 15.8°       | 0.272  | 370
8am  | 26.7°       | 0.449  | 611
9am  | 37.6°       | 0.610  | 830
10am | 48.2°       | 0.745  | 1014
11am | 57.8°       | 0.847  | 1153
12pm | 63.5°       | 0.894  | 1217
1pm  | 63.5°       | 0.894  | 1217
2pm  | 57.8°       | 0.847  | 1153
[continue pattern...]

Total daylight hours: 15.3 hours
Average irradiance: ~850 W/m²
Daily total: 850 W/m² × 15.3 h = 13,005 Wh/m² = 13.0 kWh/m²
```

**Repeat for:**
- Same latitude, winter solstice (Dec 21)
- Equator (0°), both solstices
- Arctic Circle (66.6°N), both solstices

#### Part 3: Annual Patterns and Climate Zones (15 minutes)

**Activity 3A: Year-Long Energy Analysis**

Using the Sun in Sky app's year view:

**Procedure:**
1. Set latitude to 45°N
2. Switch to year view
3. Observe the annual pattern of solar altitude
4. Identify four climate-relevant periods:
   - Spring (Mar 21 - Jun 20)
   - Summer (Jun 21 - Sep 20)
   - Fall (Sep 21 - Dec 20)
   - Winter (Dec 21 - Mar 20)

**Data Collection:**
For each season, estimate average solar noon altitude:
```
Season    | Avg Noon Alt | Avg sin(h) | Avg Daily Hours | Relative Energy
----------|--------------|------------|-----------------|----------------
Spring    |              |            |                 |
Summer    |              |            |                 |
Fall      |              |            |                 |
Winter    |              |            |                 |
```

**Climate Zone Connections:**
Students match latitudinal bands to climate zones:

| Latitude Range | Sun Pattern | Climate Zone | Example Cities |
|----------------|-------------|--------------|----------------|
| 0° - 23.4° | Sun overhead twice/year | Tropical | Singapore, Nairobi |
| 23.4° - 35° | High sun, hot summers | Subtropical | Cairo, Los Angeles |
| 35° - 60° | Moderate variation | Temperate | New York, Paris |
| 60° - 66.6° | Large variation | Subarctic | Anchorage, Reykjavik |
| 66.6° - 90° | Extreme variation, polar phenomena | Polar | Barrow, McMurdo |

### Assessment (15 minutes)

#### Formative Assessment (In-Class)

**Quick Calculations:**
1. If solar noon altitude at your location is 60°, what percentage of maximum possible solar energy are you receiving?
   - Answer: sin(60°) = 0.866 = 86.6%

2. Why does Fairbanks, Alaska (64.8°N) have cold winters despite having some daylight?
   - Answer: Low altitude angles mean sin(h) is small, even when sun is visible

#### Summative Assessment (Lab Report)

**Climate Energy Analysis Report (100 points)**

**Part 1: Individual Location Analysis (40 points)**

Choose any city worldwide. Using Sun in Sky app:
1. Record solar noon altitude for all four solstices/equinoxes (4 data points)
2. Calculate maximum possible irradiance for each date
3. Estimate daily energy totals using numerical integration (show work)
4. Create a graph showing seasonal energy variation
5. Connect energy patterns to actual climate data (temperature, precipitation) for that city

**Part 2: Comparative Analysis (30 points)**

Compare three cities at different latitudes (e.g., 0°, 45°, 70°):
1. Calculate annual total insolation for each (sum all days)
2. Determine ratio: (max monthly energy)/(min monthly energy)
3. Graph all three on same axes
4. Explain why high-latitude regions are cold despite summer midnight sun

**Part 3: Climate Implications (30 points)**

**Research Question:** "How would Earth's climate zones change if axial tilt were 45° instead of 23.4°?"

Use Sun in Sky app to:
1. Set tilt to 45°
2. Identify new tropic and arctic circle latitudes
3. Compare summer/winter extremes at 40°N for both tilts
4. Calculate change in seasonal energy variation
5. Predict ecological and human impacts

Write a 2-page analysis with:
- Quantitative comparisons (at least 5 calculated values)
- Graphs showing energy patterns for both scenarios
- Discussion of climate zone shifts
- Habitability implications

### Extension Activities

#### Advanced Research Projects

**1. Atmospheric Absorption Model (College Level)**
Real solar irradiance includes atmospheric effects:

**I_surface = I₀ × sin(h) × τ^(1/sin(h))**

Where:
- τ = atmospheric transmission coefficient (~0.7-0.8)
- 1/sin(h) = air mass (path length through atmosphere)

Tasks:
- Explain why τ^(1/sin(h)) represents atmospheric absorption
- Calculate surface irradiance for various altitudes
- Compare with simplified model (I = I₀ × sin(h))
- Graph the difference

**2. Paleoclimate Connections**
Research Earth's axial tilt variations:
- Current tilt: 23.4°
- Range over 41,000-year cycle: 22.1° to 24.5°
- Investigate Milankovitch cycles

Project:
- Model how 1° tilt change affects polar insolation
- Connect to ice age timing
- Present findings with quantitative analysis

**3. Exoplanet Habitability Study**
Design a habitable exoplanet:
- Choose axial tilt (0° to 90°)
- Choose orbital period (affects seasonal length)
- Calculate energy distribution
- Determine habitable latitude bands
- Justify choices with calculations

#### Data Science Challenge

**Global Solar Energy Database:**
Create a comprehensive dataset:

```python
# Pseudocode structure
for latitude in range(-90, 91, 10):
    for day in range(1, 366):
        calculate_daily_insolation(latitude, day)
        store_in_database()

# Generate outputs:
- Heatmap: latitude vs. day of year vs. insolation
- Annual totals by latitude
- Seasonal variation index
- Climate zone boundaries
```

**Deliverable:**
- Python/R script
- Data visualization
- Analysis report comparing model to real-world solar data

#### Engineering Application

**Solar Farm Optimization:**
Students act as solar engineers:

**Problem:** Design a 100 MW solar farm at 35°N latitude

Tasks:
1. Calculate optimal panel tilt angle (varies by season)
2. Determine energy output for fixed panels vs. tracking panels
3. Estimate monthly and annual electricity generation
4. Calculate capacity factor (actual output / theoretical maximum)
5. Create business case presentation with cost-benefit analysis

### Career Connections

**Climate Science:**
- Climate modelers use insolation calculations for global circulation models
- Paleoclimatologists study past solar forcing and ice age cycles
- IPCC scientists analyze solar radiation in climate projections

**Renewable Energy:**
- Solar engineers calculate site-specific energy potential
- Grid operators forecast solar power generation
- Energy consultants advise on renewable energy investments

**Agriculture & Ecology:**
- Agricultural scientists predict growing seasons based on insolation
- Ecologists study how solar energy drives ecosystems
- Conservation biologists assess climate change impacts on habitats

**Environmental Policy:**
- Energy policy analysts evaluate solar potential by region
- Urban planners design sustainable cities with passive solar heating
- International development specialists assess renewable energy for developing nations

### Mathematical Components Summary

**Trigonometry:**
- Sine function relationship to energy
- Integration over daylight hours
- Inverse functions for timing calculations

**Calculus:**
- Numerical integration (Riemann sums)
- Total energy as area under curve
- Rate of change analysis

**Data Analysis:**
- Statistical averages (mean daily/annual insolation)
- Ratio comparisons (seasonal variation index)
- Correlation analysis (temperature vs. insolation)

**Graphing & Visualization:**
- Time series plots (daily patterns)
- Heatmaps (latitude vs. season)
- Comparative bar charts (location comparisons)

### Homework Assignment

**Due Next Week:**

**Part 1: Calculations (50 points)**
1. Calculate daily insolation for your hometown on Jun 21 and Dec 21
2. Determine the ratio (summer energy)/(winter energy)
3. Compare your result to actual temperature data
4. Explain any discrepancies (consider ocean currents, elevation, etc.)

**Part 2: Climate Zone Report (30 points)**
- Choose one of Earth's five major climate zones
- Explain its solar energy characteristics using equations
- Include at least three calculated examples
- Discuss how plants/animals have adapted to that energy regime

**Part 3: Creative Application (20 points)**
Design an infographic explaining:
"Why Are the Tropics Hot and the Poles Cold?"
- Must include at least three equations or calculations
- Must have visual diagrams showing sun angles
- Target audience: middle school students

---

## Lesson 3: Astronomical Investigation - Testing the Model Against Reality

### Grade Level & Course
**Grades:** 10-12
**Courses:** Physics, Astronomy, Earth Science, AP Physics
**Duration:** 2-3 class periods (plus outside data collection)
**Prerequisites:** Scientific method, basic statistics, error analysis

### NGSS Standards Alignment
- **HS-ESS1-1:** Develop a model based on evidence to illustrate Earth's place in the solar system
- **HS-ESS1-4:** Use mathematical representations to predict the gravitational and orbital motions of objects
- **NGSS Practices:** Planning and carrying out investigations, analyzing and interpreting data, engaging in argument from evidence

### Learning Objectives
By the end of this lesson, students will be able to:
1. **Design** an experimental procedure to measure solar altitude in the field
2. **Collect** quantitative observational data with appropriate precision
3. **Compare** experimental measurements to theoretical predictions from Sun in Sky
4. **Analyze** sources of experimental error and model limitations
5. **Evaluate** the validity of the astronomical model through statistical analysis
6. **Communicate** findings in formal scientific report format

### Materials Needed

**Per Student Group (2-3 students):**
- Sun in Sky application (with location/date set to match field conditions)
- Smartphone with compass and clinometer apps (or dedicated instruments)
- Meter stick or measuring tape
- Protractor and plumb bob (for DIY sun angle measurement)
- Gnomon (vertical stick) and measuring tape for shadow method
- Scientific notebook for field observations
- Digital camera or smartphone for documentation
- Stopwatch or phone timer
- Graph paper and rulers

**Class Resources:**
- GPS device or smartphone GPS for precise latitude determination
- Weather data (for cloud cover, atmospheric conditions)
- Astronomical almanac or online calculator for verification
- Statistical software or graphing calculators
- Rubric for lab reports

### Scientific Concepts & Mathematical Foundations

#### Experimental Methods for Solar Altitude

**Method 1: Shadow Length (Gnomon Method)**
Most accessible, requires only a vertical stick and measuring tape.

**Geometry:**
```
tan(h) = stick_height / shadow_length
h = arctan(stick_height / shadow_length)
```

**Example:**
- 1-meter stick casts 0.8-meter shadow
- tan(h) = 1.0 / 0.8 = 1.25
- h = arctan(1.25) = 51.3°

**Error Sources:**
- Stick not perfectly vertical (use plumb bob)
- Shadow edge fuzzy (use sharp pointer at top)
- Ground not level (measure on flat surface)
- Atmospheric refraction (~0.5° near horizon)

**Method 2: Clinometer (Angle Measurement)**
Direct angle measurement to sun's center.

**Procedure:**
1. Point clinometer at sun (NEVER look directly at sun!)
2. Use projection method: aim shadow onto surface
3. Read angle from device
4. Record time precisely

**Safety:** Never look directly at the sun. Use indirect viewing methods only.

**Method 3: Sun Path Diagram**
Track sun's position at multiple times throughout day.

**Data Collection:**
- Record altitude every 30-60 minutes
- Note exact time for each measurement
- Document weather conditions
- Photograph setup for verification

#### Error Analysis Framework

**Types of Errors:**

1. **Systematic Errors** (bias, consistent direction):
   - Instrument calibration offset
   - Atmospheric refraction (always makes sun appear higher)
   - Time zone confusion (affecting hour angle)
   - Magnetic declination (if using compass for azimuth)

2. **Random Errors** (scatter, statistical):
   - Reading precision (±0.5° typical)
   - Shadow edge definition
   - Timing precision (±1 second)
   - Wind moving gnomon

**Quantifying Uncertainty:**
```
Measurement uncertainty = (max value - min value) / 2
Percent error = |experimental - theoretical| / theoretical × 100%
```

**Statistical Measures:**
```
Mean: x̄ = Σx_i / n
Standard deviation: σ = sqrt(Σ(x_i - x̄)² / (n-1))
Standard error: SE = σ / sqrt(n)
```

#### Model Limitations

The Sun in Sky app makes simplifying assumptions:

1. **Point-source sun:** Reality: sun has 0.5° angular diameter
2. **No atmospheric refraction:** Reality: ~0.5° elevation increase near horizon
3. **Circular orbit:** Reality: Earth's orbit is elliptical (e = 0.0167)
4. **365-day year:** Reality: 365.25 days (affects seasonal timing by ~1 day every 4 years)
5. **Instantaneous sunrise:** Reality: gradual twilight transition

Expected discrepancies:
- Near horizon (h < 10°): up to 1-2° due to refraction
- At zenith: within 0.1° (refraction minimal)
- Throughout year: timing drift of ~1 day per year due to 365 vs 365.25

### Introduction (20 minutes)

**Hook:**
"Scientists don't just create models—they test them ruthlessly against reality. Today you become the testing team for the Sun in Sky model. Your job: prove it right or catch it making mistakes."

**Framing Questions:**
1. "How accurate is the solar altitude formula we derived?"
2. "What real-world effects does our mathematical model ignore?"
3. "If we find discrepancies, are they errors in our measurements or limitations of the model?"

**Demonstrate:**
Live shadow measurement:
1. Go outside (or use window light)
2. Set up gnomon, measure shadow
3. Calculate altitude
4. Compare to Sun in Sky app prediction for current time/location
5. Discuss any difference observed

**Scientific Context:**
Explain how historical astronomers (Ptolemy, Copernicus, Brahe, Kepler) refined models through progressively more precise observations. Modern GPS satellites require relativistic corrections—models are never perfect, but they can be extraordinarily useful.

### Main Activity (Spans 2-3 Class Periods)

#### Phase 1: Experimental Design (Day 1, 30 minutes)

**Group Task:** Design experimental protocol

**Required Elements:**
1. **Hypothesis:** State expected relationship between measurements and app predictions
   - Example: "Solar altitude measurements will match Sun in Sky predictions within ±2° throughout the day"

2. **Variables:**
   - Independent: time of day
   - Dependent: measured solar altitude
   - Controlled: location, date, measurement method, atmospheric conditions

3. **Procedure:**
   - Step-by-step measurement protocol
   - Safety considerations (never looking at sun)
   - Data recording format (table with columns: time, measurement, calculated altitude, app prediction, difference)
   - Minimum 5 measurements spanning at least 3 hours

4. **Materials List:**
   - Specific instruments to be used
   - Justification for chosen method

5. **Error Mitigation:**
   - How will you ensure gnomon is vertical?
   - How will you minimize measurement uncertainty?
   - How will you handle cloudy conditions?

**Teacher Review:**
Before data collection, instructor reviews and approves each group's protocol.

#### Phase 2: Data Collection (Outside of class or Day 2)

**Field Observations:**

**Sample Data Table:**

```
Location: [School Name], Latitude: 40.7°N, Longitude: 74.0°W
Date: [Actual Date], Weather: Clear / Partly Cloudy / Overcast
Gnomon Height: 1.000 m ± 0.005 m

Time (EST) | Shadow Length (m) | Calculated h | App Prediction | Difference | Notes
-----------|------------------|--------------|----------------|------------|-------
10:00 AM   | 1.234 ± 0.01    | 39.0° ± 0.5° | 38.2°         | +0.8°     | Clear sky
11:00 AM   | 0.956 ± 0.01    | 46.3° ± 0.6° | 46.8°         | -0.5°     | Clear sky
12:00 PM   | 0.810 ± 0.01    | 51.0° ± 0.7° | 50.9°         | +0.1°     | Clear sky
1:00 PM    | 0.890 ± 0.01    | 48.3° ± 0.6° | 48.7°         | -0.4°     | Clear sky
2:00 PM    | 1.045 ± 0.01    | 43.7° ± 0.6° | 43.2°         | +0.5°     | Clear sky
```

**Calculations for Each Entry:**
```
h = arctan(gnomon_height / shadow_length)
h = arctan(1.000 / 1.234) = arctan(0.810) = 39.0°

Uncertainty calculation (propagation of errors):
Δh ≈ |∂h/∂L| × ΔL where L = shadow length
Δh ≈ (gnomon_height / (gnomon_height² + L²)) × ΔL
```

**Documentation:**
- Photograph setup with ruler for scale
- Note any unusual conditions (clouds, haze, etc.)
- Record exact GPS coordinates
- Note instrument limitations

#### Phase 3: Data Analysis (Day 2-3, 40 minutes)

**Statistical Analysis:**

1. **Calculate Summary Statistics:**
```
Mean difference: x̄ = Σ(measured - predicted) / n
Standard deviation: σ = sqrt(Σ(difference - x̄)² / (n-1))
Root mean square error (RMSE): sqrt(Σ(difference²) / n)
Percent errors: |difference| / predicted × 100%
```

2. **Create Visualizations:**

**Graph 1: Time Series**
- X-axis: Time of day
- Y-axis: Solar altitude (degrees)
- Plot both measured (with error bars) and predicted (line)
- Title, axis labels, legend

**Graph 2: Residual Plot**
- X-axis: Time of day
- Y-axis: Difference (measured - predicted)
- Include ±1σ and ±2σ reference lines
- Zero reference line

**Graph 3: Scatter Plot**
- X-axis: Predicted altitude
- Y-axis: Measured altitude
- Include y=x reference line (perfect agreement)
- Add linear regression fit

3. **Error Analysis:**

Categorize and quantify error sources:

**Systematic Errors:**
- If mean difference ≠ 0, suggests systematic bias
- Example: mean difference = +0.8° suggests consistent overestimation
- Possible cause: atmospheric refraction (expected ~0.5°), gnomon lean

**Random Errors:**
- Standard deviation quantifies scatter
- Example: σ = 0.5° indicates typical variation
- Compare to instrument precision (±0.5° for shadow method)

**Outliers:**
- Identify measurements >2σ from mean
- Investigate causes (clouds obscuring sun, measurement mistake?)
- Decide whether to exclude (with justification)

4. **Model Validity Assessment:**

Questions to address:
- Is RMSE within expected experimental uncertainty?
- Are differences systematic or random?
- Do differences correlate with time of day (indicating refraction effects)?
- Are there specific times when model fails?

**Acceptance Criteria:**
- RMSE < 2°: Excellent agreement
- RMSE 2-5°: Good agreement (typical for student experiments)
- RMSE > 5°: Investigate systematic errors or model limitations

#### Phase 4: Investigating Discrepancies (Day 3, 30 minutes)

**Guided Investigation:**

**Activity A: Atmospheric Refraction Research**

Students investigate why low-altitude measurements show largest errors.

**Refraction Formula (simplified):**
```
R ≈ 1/tan(h + 7.31/(h + 4.4)) arcminutes
```
Where R = refraction in arcminutes (divide by 60 for degrees), h = apparent (measured) altitude in degrees,
and the argument of tan is in degrees. At the horizon R is about 34 arcminutes.

**Task:**
1. Calculate expected refraction for each measurement
2. Adjust measured values: h_true = h_measured - R/60
3. Recalculate statistics with refraction-corrected data
4. Does agreement improve?

**Activity B: Solar Disk Size**

Sun's angular diameter: ~0.53° (varies with Earth-Sun distance)

**Questions:**
- Which part of sun do we measure: top, center, bottom of disk?
- Could this account for ~0.3° uncertainty?
- How could we improve measurement technique?

**Activity C: Equation of Time**

Research the equation of time: difference between apparent solar time (sun's position) and mean solar time (clock time).

**Maximum difference:** ±16 minutes throughout the year

**Impact on altitude:**
```
Δh_max = Δt × 15°/hour = (16 min / 60 min) × 15° = 4°
```

**Task:**
- Find equation of time for observation date
- Calculate time correction
- Does this explain any systematic error?

### Assessment (Formal Lab Report)

#### Lab Report Structure (100 points)

**Title Page (5 points)**
- Descriptive title
- Student names, date, class period
- Observing location and coordinates

**Abstract (10 points)**
- 150-250 words summarizing purpose, methods, results, conclusion
- Written last but placed first

**Introduction (15 points)**
- Scientific background on solar altitude
- Explanation of astronomical model being tested
- Statement of research question/hypothesis
- Prediction of expected results

**Methods (15 points)**
- Detailed description of measurement technique
- Diagram of experimental setup
- Data collection procedure (replicable by others)
- Error mitigation strategies
- Materials list

**Results (25 points)**
- Data table (raw measurements)
- Calculated values (derived quantities)
- Statistical summary (mean, σ, RMSE, etc.)
- At least 3 graphs (time series, residuals, scatter plot)
- Descriptive text (no interpretation yet)

**Analysis & Discussion (20 points)**
- Interpretation of results
- Comparison to predictions
- Error analysis (systematic vs. random)
- Model limitations discussion
- Investigation of discrepancies (refraction, etc.)
- Suggestions for improving experiment

**Conclusion (10 points)**
- Answer research question: Does model match reality?
- Summarize evidence supporting conclusion
- State confidence level in results
- Broader implications (model validity, applications)

**References (5 points)**
- Cited in proper format (APA, MLA, or Chicago)
- Minimum 3 sources (textbook, scientific articles, credible websites)

**Overall Quality (5 points)**
- Professional formatting
- Clear writing
- Logical flow
- Grammar and spelling

#### Grading Rubric for Each Section

**Example: Results Section (25 points)**
- Data table complete and properly formatted (5 pts)
- Calculations shown and correct (5 pts)
- Graphs have titles, labels, legends, proper scale (10 pts)
- Statistical analysis complete (RMSE, mean, σ) (3 pts)
- Results described clearly without interpretation (2 pts)

### Extension Activities

#### Advanced Statistical Analysis

**1. Chi-Squared Goodness of Fit Test**
Test whether differences between measured and predicted are consistent with random error:

```
χ² = Σ((O_i - E_i)² / σ²)
```
Where O = observed, E = expected (app prediction), σ = measurement uncertainty

Compare to critical value to assess model validity.

**2. Linear Regression Analysis**
Fit measured vs. predicted data:
```
y = mx + b
```
If model is perfect: m = 1, b = 0

Actual fit might be: y = 0.98x + 0.5° (indicating slight systematic offset)

Calculate R² (coefficient of determination) to assess fit quality.

**3. Propagation of Uncertainty**
Rigorously calculate uncertainty in derived quantities:

For h = arctan(height/length):
```
Δh = sqrt((∂h/∂H × ΔH)² + (∂h/∂L × ΔL)²)
```
Where H = gnomon height, L = shadow length

#### Research Extensions

**1. Multi-Day Campaign**
Collect data over entire week:
- Same time each day
- Track how altitude changes (seasonal effect)
- Compare to app's predictions for different dates
- Quantify seasonal change rate

**2. Atmospheric Effects Study**
Investigate how weather affects measurements:
- Clear sky vs. hazy sky
- Temperature inversions
- Humidity effects on refraction
- Compare results from different meteorological conditions

**3. Historical Astronomy Project**
Replicate measurements from historical astronomers:
- Use Ptolemy's methods (ancient Greece)
- Compare to Tycho Brahe's precision (16th century)
- Discuss how measurement precision improved over time
- Connect to development of heliocentric model

#### Programming Project

**Sun Position API Validation**
Create automated comparison:

```python
import requests
import datetime

def compare_models(lat, lon, date_time):
    # Get prediction from Sun in Sky model
    app_altitude = suninsky_calculate(lat, lon, date_time)

    # Get prediction from other source (NOAA, PyEphem, etc.)
    reference_altitude = noaa_solar_calculator(lat, lon, date_time)

    # Calculate difference
    difference = app_altitude - reference_altitude

    return {
        'time': date_time,
        'app': app_altitude,
        'reference': reference_altitude,
        'difference': difference
    }

# Run for entire day at 5-minute intervals
results = []
for hour in range(24):
    for minute in range(0, 60, 5):
        time = datetime.datetime(2025, 6, 21, hour, minute)
        results.append(compare_models(40.7, -74.0, time))

# Analyze results statistically
# Generate validation report
```

### Career Connections

**Astronomy & Space Science:**
- Observational astronomers validate telescope pointing models
- Satellite tracking requires precise solar position for power/thermal management
- Space weather scientists measure solar irradiance variations

**Surveying & Geodesy:**
- Land surveyors use solar observations for position determination
- GPS systems validate timing using solar almanacs
- Cartographers need accurate sun angle data for satellite image correction

**Metrology & Standards:**
- National labs (NIST, NPL) maintain time and position standards
- Quality assurance engineers validate instruments against known standards
- Calibration specialists ensure measurement accuracy

**Environmental Monitoring:**
- Solar radiation networks (SURFRAD, BSRN) operate worldwide
- Climate scientists validate atmospheric models
- Renewable energy forecasters verify solar prediction models

### Mathematical Components Summary

**Trigonometry:**
- Inverse tangent for altitude from shadow
- Error propagation using partial derivatives
- Angular measurement and conversion

**Statistics:**
- Descriptive statistics (mean, median, standard deviation)
- Inferential statistics (confidence intervals, hypothesis testing)
- Regression analysis (linear fits, R²)
- Chi-squared test for model validation

**Calculus (Implicit):**
- Partial derivatives for uncertainty propagation
- Understanding rate of change (seasonal variations)

**Graphical Analysis:**
- Time series plotting
- Residual analysis
- Scatter plots with regression lines
- Error bar representation

### Homework Assignment

**Pre-Lab Preparation (Due before field work):**
1. Complete experimental design worksheet
2. Practice shadow method with indoor lamp
3. Calculate expected solar altitude for 5 times during planned observation
4. Research atmospheric refraction and equation of time for your date
5. Prepare data sheets with pre-filled times

**Post-Lab Analysis (Due one week after data collection):**
1. Complete all calculations and graphs
2. Draft lab report sections (Introduction, Methods, Results)
3. Prepare questions for class discussion
4. Optional: Begin statistical analysis extensions

**Final Lab Report (Due two weeks after data collection):**
- Complete, polished lab report following rubric
- Include all sections, graphs, and analysis
- Professional formatting and presentation

---

## Lesson 4: Engineering Challenge - Optimizing Solar Panel Arrays

### Grade Level & Course
**Grades:** 11-12
**Courses:** Physics, Engineering, Environmental Science, AP Physics
**Duration:** 2-3 class periods (project-based)
**Prerequisites:** Solar altitude concepts, trigonometry, basic understanding of energy/power

### NGSS Standards Alignment
- **HS-PS3-3:** Design, build, and refine a device that works within constraints to convert one form of energy into another
- **HS-ETS1-1:** Analyze a major global challenge and specify qualitative and quantitative criteria for solutions
- **HS-ETS1-2:** Design a solution to a complex problem by breaking it down into smaller, more manageable problems
- **HS-ETS1-3:** Evaluate a solution using a computer simulation

### Learning Objectives
By the end of this lesson, students will be able to:
1. **Apply** solar altitude formulas to real-world engineering problems
2. **Optimize** solar panel tilt angles for maximum annual energy capture
3. **Calculate** seasonal and annual energy production for solar installations
4. **Evaluate** trade-offs between fixed and tracking solar arrays
5. **Design** a complete solar energy system within economic and physical constraints
6. **Present** a professional engineering proposal with quantitative justification

### Materials Needed
- Sun in Sky application
- Spreadsheet software (Excel, Google Sheets) with optimization capabilities
- Solar panel specifications (power output, efficiency curves)
- Cost data for solar equipment
- Energy consumption data (residential/commercial)
- CAD software (optional, for 3D modeling)
- Presentation software (PowerPoint, Google Slides)
- Engineering notebooks
- Calculators (scientific or graphing)

### Scientific Concepts & Mathematical Foundations

#### Solar Panel Geometry

**Power Output Relationship:**
```
P_out = P_rated × η × cos(θ)
```

Where:
- P_out = actual power output (W)
- P_rated = rated power at optimal conditions (W)
- η = efficiency factor (temperature, age, dirt) (~0.80-0.90)
- θ = angle between panel normal and sun direction

**Angle of Incidence:**
For a tilted panel:
```
cos(θ) = sin(h)sin(β) + cos(h)cos(β)cos(A_s - A_p)
```

Where:
- h = solar altitude
- β = panel tilt from horizontal
- A_s = solar azimuth
- A_p = panel azimuth

**Simplified for south-facing panels:**
When panel faces directly south/north (optimal for most locations):
```
cos(θ) ≈ cos(h - β)  [approximate for small azimuth differences]
```

**Optimal Fixed Tilt:**
Rule of thumb: β_optimal ≈ latitude (φ)
- Maximizes annual energy
- Seasonal adjustments can improve by 10-15%

#### Energy Calculations

**Daily Energy (kWh):**
```
E_daily = Σ[P_out(t) × Δt]
```
Sum power output over all daylight hours

**Annual Energy (kWh/year):**
```
E_annual = Σ[E_daily(d) for d in 1..365]
```

**Capacity Factor:**
```
CF = E_actual / (P_rated × 8760 hours)
```
Typical values: 10-25% depending on location

#### Economic Analysis

**Levelized Cost of Energy (LCOE):**
```
LCOE = (Capital Cost + Σ(O&M / (1+r)^t)) / Σ(Energy / (1+r)^t)
```

Where:
- r = discount rate (~5%)
- t = year (1 to system lifetime, typically 25 years)
- O&M = operations and maintenance costs

**Simple Payback Period:**
```
Payback = Initial Cost / (Annual Energy × Electricity Rate)
```

**Net Present Value (NPV):**
```
NPV = Σ(Cash Flow_t / (1+r)^t) - Initial Cost
```

### Introduction (20 minutes)

**Real-World Context:**
"Tesla Gigafactory 2 in Buffalo, NY produces enough solar panels annually to generate 1 GW of power. But those panels are useless if installed incorrectly. Your job: design optimal installations for three different clients."

**Engage:**
Show images of:
1. Fixed rooftop residential solar (typical home)
2. Commercial flat-roof installation with tilted racks
3. Utility-scale tracking arrays (huge solar farms)

**Questions:**
- "Why do some panels tilt while others are flat?"
- "Why do some arrays track the sun while others are fixed?"
- "How would you decide which system to install?"

**Demonstration:**
Use Sun in Sky app to show annual solar patterns at a specific latitude:
1. Set to latitude 35°N (common solar installation latitude)
2. Show year view
3. Highlight how solar noon altitude varies from ~32° (winter) to ~78° (summer)
4. Ask: "What single tilt angle best captures energy all year?"

### Main Activity (Spans 2-3 Class Periods)

#### Phase 1: Understanding Panel Orientation (Day 1, 40 minutes)

**Activity 1A: Fixed Tilt Angle Optimization**

**Scenario:**
Residential rooftop installation at 40°N latitude. Panel faces south. Determine optimal fixed tilt angle.

**Procedure:**

1. **Collect Solar Data:**
   Using Sun in Sky app, record solar noon altitude for representative days:

   ```
   Date       | Day # | Solar Noon Altitude (h)
   -----------|-------|------------------------
   Jan 15     | 15    | 27.8°
   Feb 15     | 46    | 35.4°
   Mar 15     | 74    | 46.9°
   Apr 15     | 105   | 59.8°
   May 15     | 135   | 70.0°
   Jun 15     | 166   | 73.5° (solstice)
   Jul 15     | 196   | 71.2°
   Aug 15     | 227   | 62.1°
   Sep 15     | 258   | 50.4°
   Oct 15     | 288   | 38.2°
   Nov 15     | 319   | 28.7°
   Dec 15     | 349   | 25.0° (solstice)
   ```

2. **Calculate Energy for Different Tilt Angles:**

   Test tilt angles: 0°, 20°, 30°, 40°, 50°, 60°

   For each tilt β and each month:
   ```
   Energy_relative = Σ[cos(h_i - β)] for daylight hours
   ```

   **Example Calculation (June 15, noon, β = 40°):**
   ```
   h = 73.5° (from app)
   β = 40° (panel tilt)
   Angle of incidence: θ = |h - β| = |73.5° - 40°| = 33.5°
   Energy factor: cos(33.5°) = 0.832
   ```

3. **Create Optimization Table:**

   ```
   Tilt | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec | Annual
   -----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-------
   0°   | 0.47| 0.58| 0.73| 0.87| 0.94| 0.96| 0.95| 0.88| 0.77| 0.62| 0.48| 0.42| 8.67
   20°  | 0.62| 0.71| 0.83| 0.93| 0.97| 0.97| 0.98| 0.94| 0.85| 0.73| 0.62| 0.56| 9.71
   30°  | 0.70| 0.78| 0.87| 0.95| 0.96| 0.95| 0.96| 0.95| 0.88| 0.78| 0.70| 0.65| 10.13
   40°  | 0.76| 0.82| 0.88| 0.93| 0.91| 0.88| 0.90| 0.92| 0.87| 0.80| 0.76| 0.72| 10.15
   50°  | 0.79| 0.83| 0.85| 0.87| 0.82| 0.77| 0.80| 0.86| 0.84| 0.79| 0.79| 0.76| 9.77
   60°  | 0.80| 0.82| 0.79| 0.77| 0.68| 0.62| 0.66| 0.75| 0.77| 0.75| 0.80| 0.78| 8.99
   ```

   (Values are illustrative; students calculate actual values)

4. **Graph Results:**
   - X-axis: Tilt angle (0° to 60°)
   - Y-axis: Annual energy (relative units)
   - Identify maximum (likely near φ = 40°)

**Key Finding:**
Optimal fixed tilt ≈ latitude (40°), which maximizes annual energy by ~17% compared to flat installation.

**Activity 1B: Seasonal Tilt Adjustment**

**Question:** "What if we adjust tilt twice per year: steeper in winter, shallower in summer?"

**Strategy:**
- Winter tilt (Oct-Mar): β = φ + 15° = 55°
- Summer tilt (Apr-Sep): β = φ - 15° = 25°

**Calculation:**
Recalculate energy for each season with respective tilt.

**Expected Result:**
5-10% improvement over fixed tilt, but requires manual adjustment (labor cost).

**Cost-Benefit Discussion:**
- Extra energy worth the labor?
- Automation option: motorized tilting (expensive)

#### Phase 2: Engineering Design Challenge (Day 2, 50 minutes)

**Client Scenarios:**

**Client 1: Residential Homeowner**
- Location: Denver, CO (39.7°N, 104.9°W)
- Roof: South-facing, 4/12 pitch (18.4° tilt)
- Available area: 40 m² (roof space)
- Energy use: 10,000 kWh/year (typical home)
- Budget: $15,000
- Goal: Maximize % of energy from solar

**Client 2: Commercial Building**
- Location: Phoenix, AZ (33.4°N, 112.1°W)
- Roof: Flat commercial roof
- Available area: 500 m²
- Energy use: 150,000 kWh/year
- Budget: $120,000
- Goal: Minimize payback period

**Client 3: Utility-Scale Solar Farm**
- Location: Albuquerque, NM (35.1°N, 106.6°W)
- Land: Open field, no shading
- Available area: 10,000 m² (1 hectare)
- Energy goal: 500 MWh/year
- Budget: $800,000
- Goal: Maximize 25-year NPV, compare fixed vs. tracking

**Design Requirements (All Clients):**

1. **Panel Selection:**
   - Standard panel: 2.0 m × 1.0 m = 2 m²
   - Rated power: 400 W per panel (at STC: 1000 W/m², 25°C)
   - Efficiency: 20%
   - Cost: $250 per panel

2. **Mounting Options:**
   - Fixed rack: $50 per panel
   - Seasonal adjustable: $80 per panel + $200/year labor
   - Single-axis tracker: $150 per panel + $500/year maintenance
   - Dual-axis tracker: $300 per panel + $800/year maintenance

3. **Other Costs:**
   - Inverter: $0.15 per watt
   - Installation: $1000 + $100 per panel
   - Permits & engineering: 10% of hardware cost

4. **Energy Calculation Method:**
   Use Sun in Sky app to:
   - Determine solar altitude patterns for location
   - Calculate hourly energy production
   - Sum to daily, then annual energy
   - Apply derating factors:
     * Temperature: 0.90
     * Soiling/dirt: 0.95
     * Age degradation: 0.98
     * Inverter efficiency: 0.96
     * Overall: 0.90 × 0.95 × 0.98 × 0.96 ≈ 0.80

**Student Deliverables (Per Group, 1 Client):**

1. **Technical Design:**
   - Number of panels
   - Mounting type and configuration
   - Tilt angle(s) with justification
   - Array layout diagram
   - Annual energy production (kWh/year)
   - Capacity factor (%)

2. **Energy Modeling:**
   - Spreadsheet showing monthly energy production
   - Graph: Monthly energy production vs. energy consumption
   - Calculation of % energy offset
   - Comparison to fixed tilt at latitude vs. optimized angle

3. **Economic Analysis:**
   - Total system cost (itemized)
   - Annual energy value (kWh × $0.12/kWh typical rate)
   - Simple payback period
   - 25-year NPV (5% discount rate)
   - LCOE ($/kWh)

4. **Optimization Justification:**
   - Why chosen configuration is optimal
   - Comparison to at least two alternatives
   - Sensitivity analysis: how results change if electricity rates increase 20%

**Example Calculation (Client 1 - Residential):**

**Location:** Denver, 39.7°N

**Given:** Roof tilt = 18.4° (cannot change, structural)

**Analysis:**
- Optimal tilt would be ~40° (near latitude)
- Actual roof: 18.4° (not ideal, but acceptable)
- Energy penalty: ~8% less than optimal

**Panel Count:**
- Budget: $15,000
- Cost per panel installed: $250 + $50 + $150 = $450
- Plus inverter: 400W × $0.15 = $60
- Plus installation: $100
- Total per panel: ~$610
- Fixed costs: $1000 + 10% overhead
- Panels affordable: (15,000 - 1,500) / 610 ≈ 22 panels

**Physical Check:**
- 22 panels × 2 m² = 44 m²
- Available: 40 m²
- **Constraint:** Limited to 20 panels by roof area

**Final Design:** 20 panels, fixed mount at existing roof angle (18.4°)

**Energy Production:**
Using Sun in Sky app for Denver:
- Peak sun hours (annual average): ~5.5 hours/day equivalent
- Accounting for tilt penalty: 5.5 × 0.92 = 5.1 hours/day equivalent
- Per panel: 400W × 5.1 h/day × 0.80 (derating) = 1.63 kWh/day
- 20 panels: 32.6 kWh/day
- Annual: 32.6 × 365 = 11,900 kWh/year

**Results:**
- Energy produced: 11,900 kWh/year
- Energy consumed: 10,000 kWh/year
- **Offset: 119%** (surplus, can sell back to grid)

**Economics:**
- Total cost: $12,200 (under budget!)
- Annual value: 10,000 kWh × $0.12/kWh = $1,200
- Payback: 12,200 / 1,200 = 10.2 years
- 25-year NPV (5% discount): ~$5,800 positive

**Conclusion:** Excellent investment, achieves 100% energy independence.

#### Phase 3: Tracking vs. Fixed Comparison (Day 3, 40 minutes)

**Advanced Analysis (For Client 3 - Utility Scale):**

**Fixed Array Design:**
- Tilt: 35° (latitude)
- Azimuth: 180° (south-facing)
- Energy calculation based on annual sun path

**Single-Axis Tracking:**
- Tilt: Fixed at latitude (35°)
- Rotation: East-West daily tracking
- Energy boost: Keeps panel perpendicular to sun during day
- Expected improvement: 20-30% over fixed

**Dual-Axis Tracking:**
- Both tilt and azimuth adjust continuously
- Panel always perpendicular to sun
- Expected improvement: 30-40% over fixed
- Higher maintenance, more complex

**Comparative Calculation:**

Using Sun in Sky app for Albuquerque (35.1°N), June 21:

```
Time  | Solar Alt | Fixed (35°) | Single-Axis | Dual-Axis
------|-----------|-------------|-------------|----------
6 AM  | 15°       | 0.34        | 0.87        | 1.00
9 AM  | 50°       | 0.97        | 1.00        | 1.00
Noon  | 78°       | 0.77        | 1.00        | 1.00
3 PM  | 50°       | 0.97        | 1.00        | 1.00
6 PM  | 15°       | 0.34        | 0.87        | 1.00
Daily | -         | 8.2 h-eq    | 10.6 h-eq   | 11.2 h-eq
```

**Annual Energy (500 m² array):**

```
Configuration | Panels | Annual kWh | Cost      | LCOE ($/kWh)
--------------|--------|------------|-----------|-------------
Fixed         | 250    | 175,000    | $200,000  | $0.067
Single-Axis   | 230    | 220,000    | $380,000  | $0.089
Dual-Axis     | 220    | 240,000    | $520,000  | $0.115
```

(Note: Fewer panels for tracking due to spacing requirements)

**Analysis:**
- Single-axis: 26% more energy, but 90% higher cost → higher LCOE
- Dual-axis: 37% more energy, but 160% higher cost → even higher LCOE
- **Winner:** Fixed array (lowest LCOE, best economics)

**Discussion:**
When does tracking make sense?
- High electricity prices (>$0.15/kWh)
- Limited land area (energy/area more valuable than energy/dollar)
- Grid demand peaks during midday (tracking captures peak sun)

### Assessment

#### Formative Assessment (During Project)

**Technical Review Checkpoints:**
1. Energy calculations reviewed by instructor
2. Peer review of one calculation set
3. Economic assumptions validated

**Concept Questions:**
1. "Why does a steeper panel tilt help in winter?"
2. "Why isn't a 90° vertical panel optimal, even though it's perpendicular at sunrise?"
3. "Under what economic conditions would tracking be preferred?"

#### Summative Assessment: Engineering Proposal Presentation

**Format:** 10-minute presentation + 5-minute Q&A

**Required Slides:**

1. **Title & Team**
2. **Client Overview** (needs, constraints, goals)
3. **Location Analysis** (solar resource, latitude effects)
4. **Technical Design** (panel count, tilt, layout diagram)
5. **Energy Modeling** (monthly production graph, annual totals)
6. **Economic Analysis** (costs, payback, NPV, LCOE)
7. **Optimization Process** (alternatives considered, why final design chosen)
8. **Sensitivity Analysis** (what if electricity costs change?)
9. **Recommendations** (build/don't build, future considerations)
10. **Conclusion** (summary of key findings)

**Grading Rubric (100 points):**

**Technical Accuracy (30 points)**
- Energy calculations correct (10 pts)
- Cost analysis complete and accurate (10 pts)
- Design meets all constraints (10 pts)

**Optimization Quality (25 points)**
- Multiple alternatives evaluated (10 pts)
- Clear justification for final design (10 pts)
- Sensitivity analysis performed (5 pts)

**Use of Sun in Sky Application (15 points)**
- Accurate solar altitude data extracted (5 pts)
- Appropriate application of annual patterns (5 pts)
- Comparison of different scenarios (5 pts)

**Presentation Quality (20 points)**
- Clear, organized slides (5 pts)
- Professional graphs and diagrams (5 pts)
- Effective communication (5 pts)
- Time management (5 pts)

**Q&A Performance (10 points)**
- Accurate answers to technical questions (5 pts)
- Demonstrates understanding beyond slides (5 pts)

### Extension Activities

#### Advanced Optimization

**1. Geographic Optimization:**
If you could choose any location in the US for a solar farm, where would you build it?
- Analyze 10 different latitudes
- Consider solar resource (hours of sun)
- Consider land costs
- Consider grid connection costs
- Optimize for lowest LCOE

**2. Time-of-Use Rate Optimization:**
Many utilities charge more during peak hours (noon-7pm).

**Rate Structure:**
- Off-peak (9pm-9am): $0.08/kWh
- Mid-peak (9am-noon, 7pm-9pm): $0.12/kWh
- On-peak (noon-7pm): $0.20/kWh

**Task:**
- Redesign system to maximize value (not just energy)
- Would tracking become economical?
- Calculate value-weighted LCOE

**3. Battery Storage Integration:**
Add battery system to store midday solar for evening use.

**Battery Specs:**
- Capacity: 13.5 kWh (like Tesla Powerwall)
- Cost: $10,000 installed
- Efficiency: 90% round-trip
- Lifetime: 10 years

**Analysis:**
- Does battery improve economics?
- What capacity is optimal?
- How does time-of-use pricing affect results?

#### Programming Challenge

**Solar Farm Simulator:**
Create simulation software:

```python
class SolarArray:
    def __init__(self, latitude, panel_count, tilt_angle, tracking_type):
        self.latitude = latitude
        self.panels = panel_count
        self.tilt = tilt_angle
        self.tracking = tracking_type  # 'fixed', 'single', 'dual'

    def calculate_hourly_power(self, day, hour):
        # Use solar altitude formula
        # Apply tracking algorithm
        # Return power output (W)
        pass

    def simulate_year(self):
        # Calculate energy for every hour of year
        # Return annual production (kWh)
        pass

    def optimize_tilt(self):
        # Test all tilt angles 0-90°
        # Return optimal angle for maximum annual energy
        pass

    def economic_analysis(self, electricity_rate):
        # Calculate NPV, payback, LCOE
        # Return financial metrics
        pass
```

**Output:** Interactive dashboard showing energy production by month, optimal configurations, economic comparisons.

#### Research Extensions

**1. Bifacial Panels:**
Research panels that capture light from both sides (front and reflected ground light on back).
- How does ground albedo (reflectivity) affect performance?
- Optimal tilt angle changes?
- Economic viability?

**2. Agrivoltaics:**
Combining agriculture and solar panels (crops growing under elevated panels).
- How does partial shade affect crop yields?
- Panel height and spacing optimization
- Dual land-use economics

**3. Floating Solar (Floatovoltaics):**
Solar panels on reservoirs and lakes.
- Cooling effect on panels (improves efficiency)
- Reduced water evaporation
- Environmental impacts

### Career Connections

**Renewable Energy Engineering:**
- Solar design engineers optimize real projects daily
- Energy consultants perform exactly these calculations for clients
- Project developers evaluate site feasibility

**Financial Analysis:**
- Investment analysts model solar project economics
- Utility planners forecast renewable energy integration
- Policy analysts design incentive programs (tax credits, rebates)

**Software Engineering:**
- PVsyst, Helioscope, SAM: industry-standard solar modeling software
- Developers create optimization algorithms
- Machine learning engineers predict solar generation

**Construction & Installation:**
- Solar installers implement optimized designs
- Project managers coordinate large-scale deployments
- Quality inspectors ensure proper installation

### Mathematical Components Summary

**Trigonometry:**
- Angle of incidence calculations
- Cosine relationship to energy capture
- Optimization using derivatives (max/min)

**Integration & Summation:**
- Daily energy as sum of hourly production
- Annual energy as sum of daily values
- Numerical integration techniques

**Optimization:**
- Single-variable optimization (tilt angle)
- Constrained optimization (budget, area limits)
- Multi-objective optimization (cost vs. performance)

**Financial Mathematics:**
- Net present value (NPV)
- Time value of money
- Discount rate calculations
- Levelized cost of energy (LCOE)

**Data Analysis:**
- Comparative analysis (multiple designs)
- Sensitivity analysis (parameter variations)
- Cost-benefit analysis

### Homework Assignment

**Individual Component (Due before presentations):**

1. **Personal Energy Audit:**
   - Find your home's electricity bills (last 12 months)
   - Calculate monthly and annual consumption (kWh)
   - Research your electricity rate ($/kWh)
   - Calculate annual electricity cost

2. **Home Solar Feasibility:**
   - Determine your home's latitude
   - Use Sun in Sky to find annual solar patterns
   - Research your roof area and orientation
   - Estimate: How many panels could fit?
   - Calculate: Would solar be economical for your family?
   - Write 1-page analysis with calculations

**Group Component (Presentation preparation):**
- Complete all calculations for assigned client
- Create presentation slides
- Practice presentation (meet timing requirement)
- Prepare for Q&A (anticipate questions)

**Reflection (Extra Credit):**
Write 500 words on:
"How does understanding solar geometry change your perspective on renewable energy?"
- Include personal insights from the project
- Discuss barriers to wider solar adoption
- Propose one policy or technology that could accelerate deployment

---

## Additional Resources for All Lessons

### Online Tools & Calculators
- Sun in Sky application (primary tool)
- NREL PVWatts Calculator (solar energy)
- NOAA Solar Calculator (reference data)
- Desmos or GeoGebra (mathematical modeling)
- Google Earth (site analysis, latitude determination)

### Datasets
- NREL National Solar Radiation Database (NSRDB)
- NASA POWER Data Access Viewer (global solar data)
- NOAA Climate Data Online (temperature, weather)
- World Bank Climate Change Knowledge Portal

### Reference Materials
- "Astronomy: Principles and Practice" by A.E. Roy & D. Clarke
- "Solar Engineering of Thermal Processes" by Duffie & Beckman
- NREL Solar Resource Assessment guides
- NGSS Standards documentation

### Assessment Tools
- Lab report rubrics (provided in each lesson)
- Peer review forms
- Calculation checklists
- Presentation evaluation rubrics

### Safety Considerations
**CRITICAL:** Never look directly at the sun
- Use projection methods only
- Indirect viewing through shadows or pinholes
- Supervise all outdoor observations
- Provide sun safety education (UV exposure, heat)

### Differentiation Strategies

**For Advanced Learners:**
- Extension activities involving programming
- Research projects on cutting-edge topics
- Peer teaching opportunities
- Independent investigation of related phenomena

**For Struggling Students:**
- Guided calculation worksheets with steps
- Visual aids and diagrams
- Partner work with mixed-ability groups
- Simplified data sets
- Focus on conceptual understanding before calculations

**For English Language Learners:**
- Visual representations of concepts
- Vocabulary lists with definitions
- Bilingual resources where available
- Demonstration before independent work
- Sentence frames for written responses

### Cross-Curricular Connections

**Mathematics:**
- Trigonometry applications
- Coordinate systems
- Statistical analysis
- Optimization problems
- Financial mathematics

**History:**
- Development of astronomy (Ptolemy, Copernicus, Kepler, Galileo)
- Navigation using celestial objects
- Ancient astronomical observatories (Stonehenge, Mayan pyramids)

**Geography:**
- Climate zones
- Latitude/longitude systems
- Map projections
- Global patterns (temperature, biomes)

**Economics:**
- Renewable energy markets
- Cost-benefit analysis
- Energy policy and incentives
- International energy trade

**Environmental Science:**
- Climate change and solar forcing
- Renewable energy and sustainability
- Ecological responses to solar radiation
- Carbon footprint reduction

### College & Career Readiness

These lessons prepare students for:
- **College majors:** Physics, Astronomy, Engineering (all types), Environmental Science, Climate Science, Computer Science
- **Careers:** Research scientist, engineer, architect, solar installer, energy analyst, climate scientist, data scientist, software developer
- **Skills:** Quantitative reasoning, data analysis, technical writing, programming, scientific investigation, engineering design

### Alignment with AP Courses

**AP Physics 1/2:**
- Energy and work calculations
- Geometric optics (angles of incidence)
- Scientific investigation

**AP Physics C:**
- Vector analysis (advanced students)
- Calculus-based energy integration
- Optimization using derivatives

**AP Environmental Science:**
- Solar energy and climate
- Renewable energy technologies
- Global energy budgets

**AP Computer Science:**
- Algorithm development
- Data processing and visualization
- Optimization problems

---

## Conclusion

These high school lesson plans leverage the Sun in Sky application to provide rigorous, college-preparatory education in astronomy, physics, climate science, and engineering. Each lesson:

✓ **Meets NGSS standards** with specific alignment to high school performance expectations
✓ **Emphasizes mathematical reasoning** with real equations and calculations
✓ **Promotes scientific investigation** through hypothesis testing and data analysis
✓ **Connects to real-world applications** in careers from engineering to climate science
✓ **Challenges advanced students** with extension activities and research projects
✓ **Provides differentiation** to support all learners

Students completing these lessons will gain:
- Deep understanding of celestial mechanics
- Practical experience with scientific modeling
- Skills in data analysis and error assessment
- Engineering design and optimization abilities
- Awareness of renewable energy technologies
- Preparation for STEM careers and college courses

The Sun in Sky application serves as an invaluable tool for making abstract astronomical concepts concrete, testable, and applicable to critical issues like climate change and sustainable energy.
