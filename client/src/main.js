/* Orbital Cinema: a handcrafted canvas journey driven by one progress value so the stars, camera, HUD, and sound move as one system. */

import { planet } from './planet.js'

const SCENES = [
  { id: 'earth', number: '01', title: 'Explore the universe', kicker: 'Earth orbit', copy: 'A living world suspended in deep space.', accent: '#9fd8ff', type: 'earth', range: [0, .11] },
  { id: 'launch', number: '02', title: 'Rocket launch', kicker: 'T minus ascent', copy: 'Ignition blooms through smoke as the camera follows the climb.', accent: '#f3b562', type: 'launch', range: [.11, .24] },
  { id: 'departure', number: '03', title: 'Leaving Earth', kicker: 'Orbital escape', copy: 'Satellites drift by as the home world falls quietly behind.', accent: '#b8c8ff', type: 'departure', range: [.24, .36] },
  { id: 'moon', number: '04', title: 'Moon pass', kicker: 'Lunar flyby', copy: 'Cratered regolith catches a cold sliver of sunlight.', accent: '#dce8ff', type: 'moon', range: [.36, .45] },
  { id: 'mars', number: '05', title: 'Mars', kicker: 'Dust frontier', copy: 'Thin atmosphere. Iron plains. Ancient riverbeds below.', accent: '#ee8d63', type: 'mars', range: [.45, .56] },
  { id: 'belt', number: '06', title: 'Asteroid belt', kicker: 'High velocity transit', copy: 'Rock and metal shear past the lens with dangerous depth.', accent: '#d0c2a4', type: 'belt', range: [.56, .69] },
  { id: 'saturn', number: '07', title: 'Saturn', kicker: 'Ring plane crossing', copy: 'Billions of ice fragments turn sunlight into a blade.', accent: '#f4c982', type: 'saturn', range: [.69, .8] },
  { id: 'milky-way', number: '08', title: 'Milky Way', kicker: 'Beyond the planets', copy: 'The solar system dissolves into a river of stars.', accent: '#d1b4ff', type: 'milky-way', range: [.8, .89] },
  { id: 'deep-space', number: '09', title: 'Deep space', kicker: 'Signal fades', copy: 'Light thins out. Motion becomes the only landmark.', accent: '#9bbdff', type: 'deep-space', range: [.89, .96] },
  { id: 'black-hole', number: '10', title: 'Black hole', kicker: 'Event horizon', copy: 'Gravity folds the sky and pulls the journey inward.', accent: '#f3b562', type: 'black-hole', range: [.96, 1] },
]

const EXPLORE = {
  moon: {
    label: 'Moon', speed: .76, glow: '154,176,212',
    render: (context, x, y, radius, rotation) => planet(context, x, y, radius, 'moon', 0, rotation),
    facts: `<p class="mars-explore-kicker">Lunar data</p>
      <dl><div><dt>Diameter</dt><dd>About 3,475 km</dd></div><div><dt>Surface gravity</dt><dd>About 1/6 of Earth's</dd></div><div><dt>Phases</dt><dd>Sunlit view changes</dd></div></dl>
      <p class="mars-facts-source">Source: <a href="https://science.nasa.gov/moon/facts/" target="_blank" rel="noopener noreferrer">NASA Moon Facts</a> · <a href="https://science.nasa.gov/wp-content/uploads/2024/01/62217main-moon-lithograph.pdf" target="_blank" rel="noopener noreferrer">NASA Moon data</a></p>
      <div class="mars-fact-sections"><details><summary>Lunar phases</summary><div class="mars-fact-content"><p>The Moon's phases arise as its orbit around Earth changes how much of its sunlit half we see. Dragging this illustration only rotates its texture; it does not simulate phases.</p><p class="mars-facts-source">Source: <a href="https://science.nasa.gov/moon/moon-phases/" target="_blank" rel="noopener noreferrer">NASA Moon Phases</a></p></div></details>
      <details><summary>Apollo</summary><div class="mars-fact-content"><p>Six Apollo missions landed astronauts on the Moon between 1969 and 1972, returning lunar samples for study.</p><p class="mars-facts-source">Source: <a href="https://www.nasa.gov/the-apollo-program/" target="_blank" rel="noopener noreferrer">NASA Apollo Program</a></p></div></details></div>`,
  },
  mars: {
    label: 'Mars', speed: .76, glow: '243,89,54',
    render: (context, x, y, radius, rotation) => planet(context, x, y, radius, 'mars', 0, rotation),
  },
  saturn: {
    label: 'Saturn', speed: 1.25, glow: '243,183,108',
    render: (context, x, y, radius, rotation) => drawSaturn(context, x, y, radius, -.2, 0, rotation),
    facts: `<p class="mars-explore-kicker">Planetary data</p>
      <dl><div><dt>Equatorial diameter</dt><dd>About 120,500 km</dd></div><div><dt>Rings</dt><dd>Ice, rock &amp; dust</dd></div><div><dt>Largest moon</dt><dd>Titan</dd></div></dl>
      <p class="mars-facts-source">Source: <a href="https://science.nasa.gov/saturn/facts/" target="_blank" rel="noopener noreferrer">NASA Saturn Facts</a></p>
      <div class="mars-fact-sections"><details><summary>Rings</summary><div class="mars-fact-content"><p>Saturn's rings contain billions of icy and rocky pieces, some coated with dust. The illustration shows a stylized ring plane, not a geographic map.</p><p class="mars-facts-source">Source: <a href="https://science.nasa.gov/saturn/facts/" target="_blank" rel="noopener noreferrer">NASA Saturn Facts</a></p></div></details>
      <details><summary>Titan</summary><div class="mars-fact-content"><p>Titan is Saturn's largest moon. It has a thick atmosphere and lakes and seas of liquid methane and ethane.</p><p class="mars-facts-source">Source: <a href="https://science.nasa.gov/saturn/moons/titan/facts/" target="_blank" rel="noopener noreferrer">NASA Titan Facts</a></p></div></details>
      <details><summary>Cassini</summary><div class="mars-fact-content"><p>Cassini orbited Saturn from 2004 to 2017, studying the planet, its rings, and moons. It carried the Huygens probe to Titan.</p><p class="mars-facts-source">Source: <a href="https://science.nasa.gov/mission/cassini/grand-finale/overview/" target="_blank" rel="noopener noreferrer">NASA Cassini Overview</a></p></div></details></div>`,
  },
}

// NASA NSSDCA detailed fact sheets: mean diameter = 2 × volumetric mean radius.
const COMPARE_WORLDS = {
  earth: { name: 'Earth', meanDiameterKm: 12742, gravityMs2: 9.82, siderealHours: 23.9345, source: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html' },
  moon: { name: 'Moon', meanDiameterKm: 3474.8, gravityMs2: 1.62, siderealHours: 655.720, source: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html' },
  mars: { name: 'Mars', meanDiameterKm: 6779, gravityMs2: 3.73, siderealHours: 24.6229, source: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html' },
  saturn: { name: 'Saturn', meanDiameterKm: 116464, gravityMs2: 11.19, siderealHours: 10.656, source: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html' },
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const root = document.querySelector('#root')

root.innerHTML = `
  <main class="journey" aria-label="Odyssey 01 interactive space journey">
    <canvas class="space-canvas" aria-hidden="true"></canvas>
    <div class="grain" aria-hidden="true"></div>
    <div class="vignette" aria-hidden="true"></div>

    <header class="topbar">
      <a class="brand" href="#odyssey" aria-label="Odyssey 01 home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Odyssey <b>01</b></span>
      </a>
      <div class="top-actions">
        <button class="audio-toggle hud-control" type="button" aria-pressed="false"><span class="status-light"></span><span class="audio-label">Audio off</span></button>
        <span class="mission-counter hud-control" aria-live="polite">01 / 10</span>
      </div>
    </header>

    <section class="story-copy" aria-live="polite">
      <p class="eyebrow"><span class="eyebrow-rule"></span><span class="scene-kicker">Earth orbit</span></p>
      <h1 class="scene-title">Explore the universe</h1>
      <p class="scene-copy">A living world suspended in deep space.</p>
      <button class="explore-mars" type="button" hidden>Explore Mars <span aria-hidden="true">↗</span></button>
      <div class="copy-meta"><span class="copy-line"></span><span>Transmission stable</span></div>
    </section>

    <aside class="telemetry" aria-label="Mission telemetry">
      <div class="telemetry-item"><span>Altitude</span><strong class="altitude">420 km</strong></div>
      <div class="telemetry-item"><span>Velocity</span><strong class="velocity">12.0 km/s</strong></div>
      <div class="telemetry-item"><span>Signal</span><strong class="signal">98%</strong></div>
    </aside>

    <div class="scroll-cue"><span class="scroll-line"></span><span>Scroll to navigate</span></div>
    <div class="progress-track"><span class="progress-bar"></span></div>

    <nav class="scene-nav" aria-label="Journey scenes">
      <div class="nav-heading"><span class="nav-label">Mission index</span><button class="map-toggle" type="button" aria-haspopup="dialog">Map</button></div>
      <div class="nav-list"></div>
    </nav>

    <div class="scene-select-heading"><label class="scene-select-label" for="scene-select">Mission index</label><button class="map-toggle" type="button" aria-haspopup="dialog">Map</button></div>
    <select class="scene-select" id="scene-select" aria-label="Jump to journey scene"></select>

    <button class="recenter" type="button">Recenter view <span>R</span></button>
    <p class="sr-status" aria-live="polite"></p>
  </main>
  <dialog class="mars-dialog" aria-labelledby="mars-dialog-title" aria-describedby="mars-dialog-hint">
    <div class="mars-explore">
      <header class="mars-explore-header">
        <div><p class="mars-explore-kicker">Mission 05 / Field view</p><h2 id="mars-dialog-title">Explore Mars</h2></div>
        <button class="mars-continue" type="button">Continue Journey</button>
      </header>
      <div class="mars-explore-body">
        <div class="mars-view">
          <div class="mars-globe-area" tabindex="0" role="group" aria-label="Mars globe. Drag left or right to rotate. Use the controls below to rotate, zoom, or reset.">
            <canvas class="mars-globe" aria-hidden="true"></canvas>
          </div>
          <p class="mars-view-hint" id="mars-dialog-hint">Drag horizontally to rotate. Use the buttons or arrow keys to explore.</p>
          <div class="mars-controls" aria-label="Mars globe controls">
            <button type="button" data-mars-action="left" aria-label="Rotate Mars left">← Rotate</button>
            <button type="button" data-mars-action="right" aria-label="Rotate Mars right">Rotate →</button>
            <button type="button" data-mars-action="out" aria-label="Zoom out">−</button>
            <button type="button" data-mars-action="in" aria-label="Zoom in">+</button>
            <button type="button" data-mars-action="reset">Reset view</button>
          </div>
        </div>
        <aside class="mars-facts" aria-label="Mars facts">
          <p class="mars-explore-kicker">Planetary data</p>
          <dl>
            <div><dt>Diameter</dt><dd>About 6,780 km</dd></div>
            <div><dt>Surface gravity</dt><dd>About 38% of Earth's</dd></div>
            <div><dt>Solar day</dt><dd>About 24.6 hours</dd></div>
          </dl>
          <p class="mars-facts-source">Source: <a href="https://science.nasa.gov/mars/facts/" target="_blank" rel="noopener noreferrer">NASA Mars Facts</a> · <a href="https://science.nasa.gov/resource/mars-quick-facts/" target="_blank" rel="noopener noreferrer">NASA Quick Facts</a></p>
          <div class="mars-fact-sections">
            <details>
              <summary>Orbit</summary>
              <div class="mars-fact-content">
                <p>Mars orbits about 228 million km from the Sun on average. One Martian year lasts about 687 Earth days.</p>
                <p class="mars-facts-source">Source: <a href="https://science.nasa.gov/mars/facts/" target="_blank" rel="noopener noreferrer">NASA Mars Facts</a></p>
              </div>
            </details>
            <details>
              <summary>Surface &amp; Atmosphere</summary>
              <div class="mars-fact-content">
                <p><strong>Air:</strong> Mars has a thin atmosphere made mostly of carbon dioxide.</p>
                <p><strong>Temperature:</strong> The median surface temperature is about −65 °C. It varies widely with location and time of day because the thin atmosphere loses heat easily.</p>
                <p><strong>Red color:</strong> Iron minerals in the rocks and dust oxidize, giving Mars its rusty appearance.</p>
                <p><strong>Olympus Mons:</strong> The largest volcano in the solar system.</p>
                <p><strong>Valles Marineris:</strong> A vast canyon system about 3,870 km long.</p>
                <p class="mars-map-note">Landmarks are described in text; this procedural globe does not map real locations.</p>
                <p class="mars-facts-source">Sources: <a href="https://science.nasa.gov/mars/facts/" target="_blank" rel="noopener noreferrer">NASA Mars Facts</a> · <a href="https://science.nasa.gov/solar-system/temperatures-across-our-solar-system/" target="_blank" rel="noopener noreferrer">NASA Temperatures</a></p>
              </div>
            </details>
            <details>
              <summary>Moons &amp; Missions</summary>
              <div class="mars-fact-content">
                <p><strong>Phobos &amp; Deimos:</strong> Mars has two small, irregularly shaped moons; Phobos is the larger and closer of the two.</p>
                <p><strong>Curiosity:</strong> Designed to investigate whether Mars ever had conditions suitable for microbial life.</p>
                <p><strong>Perseverance:</strong> Designed to seek signs of ancient microbial life and collect rock and soil samples for possible future return to Earth.</p>
                <p class="mars-facts-source">Sources: <a href="https://science.nasa.gov/mars/facts/" target="_blank" rel="noopener noreferrer">NASA Mars Facts</a> · <a href="https://science.nasa.gov/mission/msl-curiosity/science/" target="_blank" rel="noopener noreferrer">NASA Curiosity Science</a> · <a href="https://science.nasa.gov/mission/mars-2020-perseverance/" target="_blank" rel="noopener noreferrer">NASA Perseverance</a></p>
              </div>
            </details>
          </div>
        </aside>
      </div>
    </div>
  </dialog>
  <dialog class="map-dialog" aria-labelledby="map-dialog-title" aria-describedby="map-dialog-hint">
    <div class="map-shell">
      <header class="map-header"><div><p class="map-kicker">Odyssey 01 / Route</p><h2 id="map-dialog-title">Destination Map</h2></div><button class="map-close" type="button">Close</button></header>
      <div class="map-toolbar"><button class="compare-open" type="button">Compare Worlds</button><button class="compare-back" type="button" hidden>Back to Map</button></div>
      <div class="map-view">
        <p class="map-hint" id="map-dialog-hint">Choose a stop to continue the journey.</p>
        <ol class="map-route" aria-label="Journey stops"></ol>
      </div>
      <section class="compare-view" aria-label="Compare Worlds" hidden>
        <div class="compare-selectors">
          <label>First world<select class="compare-first"></select></label>
          <label>Second world<select class="compare-second"></select></label>
        </div>
        <div class="compare-results" aria-live="polite"></div>
        <p class="compare-note">Approximate values. Mean diameter is twice the volumetric mean radius; for Saturn it refers approximately to the visible cloud tops. Gravity is mean gravitational acceleration, excluding rotation; Saturn's value is at the 1-bar atmospheric level, not a solid surface. Sidereal rotation is measured against distant stars, unlike the solar day shown in Mars Explore Mode.</p>
        <p class="compare-sources">NASA data: <span class="compare-source-links"></span>. <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/fact_notes.html" target="_blank" rel="noopener noreferrer">Measurement definitions</a>.</p>
      </section>
    </div>
  </dialog>
  <div class="scroll-space" id="odyssey" aria-hidden="true"></div>
`

const journey = document.querySelector('.journey')
const canvas = document.querySelector('.space-canvas')
const ctx = canvas.getContext('2d')
const navList = document.querySelector('.nav-list')
const sceneSelect = document.querySelector('.scene-select')
const progressBar = document.querySelector('.progress-bar')
const sceneTitle = document.querySelector('.scene-title')
const sceneKicker = document.querySelector('.scene-kicker')
const sceneCopy = document.querySelector('.scene-copy')
const missionCounter = document.querySelector('.mission-counter')
const altitude = document.querySelector('.altitude')
const velocity = document.querySelector('.velocity')
const signal = document.querySelector('.signal')
const srStatus = document.querySelector('.sr-status')
const audioButton = document.querySelector('.audio-toggle')
const audioLabel = document.querySelector('.audio-label')
const recenter = document.querySelector('.recenter')
const exploreButton = document.querySelector('.explore-mars')
const marsDialog = document.querySelector('.mars-dialog')
const marsContinue = document.querySelector('.mars-continue')
const marsGlobeArea = document.querySelector('.mars-globe-area')
const marsCanvas = document.querySelector('.mars-globe')
const marsContext = marsCanvas.getContext('2d')
const marsControls = document.querySelector('.mars-controls')
const marsFacts = document.querySelector('.mars-facts')
const mapDialog = document.querySelector('.map-dialog')
const mapRoute = document.querySelector('.map-route')
const mapButtons = document.querySelectorAll('.map-toggle')
const mapClose = document.querySelector('.map-close')
const mapView = document.querySelector('.map-view')
const compareView = document.querySelector('.compare-view')
const compareOpen = document.querySelector('.compare-open')
const compareBack = document.querySelector('.compare-back')
const compareFirst = document.querySelector('.compare-first')
const compareSecond = document.querySelector('.compare-second')
const compareResults = document.querySelector('.compare-results')
const compareSourceLinks = document.querySelector('.compare-source-links')
const marsFactsMarkup = marsFacts.innerHTML
const exploreTitle = document.querySelector('#mars-dialog-title')
const exploreKicker = document.querySelector('.mars-explore-header .mars-explore-kicker')

let progress = 0
let targetProgress = 0
let currentScene = SCENES[0]
let previousScene = currentScene
let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }
let audioEnabled = false
let audioContext
let masterGain
let droneOsc
let pulseOsc
let launchOsc
let droneGain
let pulseGain
let launchGain
let stars = []
let previousTime
let transition = 1
let journeyFrame = null
let resizeFrame = null
let exploreSnapshot
let mapSnapshot
let mapDestination = null
let mapOpener
let exploreScene
let marsRotation = 0
let marsInitialRotation = 0
let marsZoom = 1
let marsPointerId = null
let marsPointerX = 0
const sceneLayer = document.createElement('canvas')
const sceneContext = sceneLayer.getContext('2d')

function getScene(value) {
  return SCENES.find((scene) => value >= scene.range[0] && value <= scene.range[1]) || SCENES[SCENES.length - 1]
}

function clamp(value, min = 0, max = 1) { return Math.min(max, Math.max(min, value)) }
function ease(value) { return value * value * (3 - 2 * value) }
function sceneProgress(scene, value = progress) { return clamp((value - scene.range[0]) / (scene.range[1] - scene.range[0])) }

function makeStars() {
  const count = window.innerWidth < 700 ? 420 : 820
  if (stars.length === count) return
  stars = Array.from({ length: count }, (_, index) => ({
    x: Math.random(), y: Math.random(), z: Math.random(), size: Math.random() * 1.6 + .3,
    hue: index % 13 === 0 ? 42 : index % 9 === 0 ? 200 : 0, twinkle: Math.random() * Math.PI * 2,
  }))
}

function resizeCanvas() {
  const width = window.innerWidth
  const height = window.innerHeight
  const ratio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.35 : 1.8)
  const pixelWidth = Math.round(width * ratio)
  const pixelHeight = Math.round(height * ratio)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  if (sceneLayer.width !== pixelWidth || sceneLayer.height !== pixelHeight) {
    sceneLayer.width = pixelWidth
    sceneLayer.height = pixelHeight
  }
  sceneContext.setTransform(ratio, 0, 0, ratio, 0, 0)
  makeStars()
}

function scheduleResize() {
  if (resizeFrame !== null) return
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = null
    resizeCanvas()
  })
}

function drawStarfield(time) {
  const width = window.innerWidth
  const height = window.innerHeight
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = '#02060d'
  ctx.fillRect(0, 0, width, height)
  const parallaxX = mouse.x * 12
  const parallaxY = mouse.y * 7
  for (const star of stars) {
    const drift = reducedMotion ? 0 : ((time * .000008 * (1 + star.z * 4)) % 1)
    const x = ((star.x + parallaxX / width * (1 - star.z) + drift * (star.z - .35)) % 1 + 1) % 1 * width
    const y = ((star.y + parallaxY / height * (1 - star.z)) % 1 + 1) % 1 * height
    const alpha = .16 + star.z * .65 + Math.sin(time * .0012 + star.twinkle) * .08
    const size = star.size * (.4 + star.z * 1.1)
    ctx.fillStyle = star.hue === 42 ? `rgba(243,181,98,${alpha})` : star.hue === 200 ? `rgba(159,216,255,${alpha})` : `rgba(238,244,255,${alpha})`
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }
}

function glow(context, x, y, radius, color, opacity) {
  const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
  gradient.addColorStop(0, `rgba(${color},${opacity})`)
  gradient.addColorStop(1, `rgba(${color},0)`)
  context.fillStyle = gradient
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}

function orbit(context, x, y, radius, aspect, angle, color, width, start = 0, end = Math.PI * 2) {
  context.beginPath()
  context.ellipse(x, y, radius, radius * aspect, angle, start, end)
  context.strokeStyle = color
  context.lineWidth = width
  context.stroke()
}

const SATURN_OUTER_RING = 1.24 + 30 * .041
const EXPLORE_MIN_ZOOM = .7
const EXPLORE_MAX_ZOOM = 1.6

function drawSaturn(context, x, y, radius, tilt, time, rotation) {
  for (const front of [false, true]) {
    if (front) planet(context, x, y, radius, 'saturn', time, rotation)
    for (let i = 0; i < 31; i++) {
      if (i >= 13 && i <= 16) continue
      orbit(context, x, y, radius * (1.24 + i * .041), .31, tilt,
        `rgba(240,203,155,${.12 + (i % 5) * .085})`, 1 + i % 3 * .7,
        front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2)
    }
  }
}

function drawScene(context, scene, time, value) {
  const width = window.innerWidth
  const height = window.innerHeight
  const compact = width < 780
  const size = Math.min(width, height)
  const phase = reducedMotion ? .45 : sceneProgress(scene, value)
  const travel = ease(phase)
  const mobileScale = compact ? Math.min(1, Math.max(.72, height / 720)) : 1
  const x = width * ((compact ? .5 : .65) + mouse.x * (compact ? .018 : .036))
  const y = height * ((compact ? .59 : .49) + mouse.y * (compact ? .014 : .028))
  const radius = size * (compact ? (.18 + travel * .025) * mobileScale : (.24 + travel * .045))

  switch (scene.type) {
    case 'earth':
    case 'departure': {
      const departing = scene.type === 'departure'
      const scale = departing ? 1 - travel * .62 : 1
      const cx = x + (departing ? travel * width * .22 : 0)
      const cy = y + (departing ? travel * height * .25 : 0)
      glow(context, cx, cy, radius * scale * 1.6, '52,145,255', .34)
      orbit(context, cx, cy, radius * scale * 1.28, .32, -.34, 'rgba(124,196,255,.28)', 1)
      planet(context, cx, cy, radius * scale, 'earth', time)
      const angle = time * .0007
      const orbitRadius = radius * scale * 1.28
      const ox = Math.cos(angle) * orbitRadius
      const oy = Math.sin(angle) * orbitRadius * .32
      const sx = cx + ox * Math.cos(-.34) - oy * Math.sin(-.34)
      const sy = cy + ox * Math.sin(-.34) + oy * Math.cos(-.34)
      if (Math.sin(angle) > 0 || Math.hypot(sx - cx, sy - cy) > radius * scale) {
        glow(context, sx, sy, 17, '130,225,255', .85)
        context.fillStyle = '#daf8ff'
        context.fillRect(sx - 2, sy - 2, 4, 4)
      }
      break
    }
    case 'launch': {
      const rocketY = compact ? y + height * (.08 - travel * .25) : y + height * (.25 - travel * .56)
      const scale = Math.min(size / 650, 1.2)
      for (let i = 0; i < 48; i++) {
        const age = ((time * .00042 + i / 48) % 1)
        const spread = Math.sin(i * 31.7) * age * size * .21
        glow(context, x + spread, rocketY + (68 + age * 410) * scale,
          (14 + age * 66) * scale, age < .34 ? '255,145,56' : '136,129,153', (1 - age) * .38)
      }
      context.save()
      context.translate(x, rocketY)
      context.scale(scale, scale)
      const plume = context.createLinearGradient(0, 45, 0, 220)
      plume.addColorStop(0, '#fff8da')
      plume.addColorStop(.35, '#ffae46')
      plume.addColorStop(1, 'rgba(255,82,20,0)')
      context.fillStyle = plume
      context.beginPath()
      context.moveTo(-16, 54)
      context.quadraticCurveTo(-20, 139, 0, 182 + Math.sin(time * .045) * 28)
      context.quadraticCurveTo(20, 139, 16, 54)
      context.fill()
      const hull = context.createLinearGradient(-30, 0, 30, 0)
      hull.addColorStop(0, '#354352')
      hull.addColorStop(.43, '#e6eef4')
      hull.addColorStop(1, '#52616c')
      context.fillStyle = hull
      context.beginPath()
      context.moveTo(0, -92)
      context.quadraticCurveTo(22, -72, 22, -27)
      context.lineTo(22, 24)
      context.lineTo(38, 65)
      context.lineTo(-38, 65)
      context.lineTo(-22, 24)
      context.lineTo(-22, -27)
      context.quadraticCurveTo(-22, -72, 0, -92)
      context.fill()
      glow(context, 0, -33, 13, '95,203,255', .85)
      context.restore()
      break
    }
    case 'moon':
    case 'mars': {
      const cx = x + (travel - .5) * size * .28
      const color = scene.type === 'mars' ? '243,89,54' : '154,176,212'
      glow(context, cx, y, radius * 1.65, color, .25)
      planet(context, cx, y, radius, scene.type, time * .76)
      break
    }
    case 'belt': {
      glow(context, x, y, size * .46, '177,115,67', .22)
      for (let i = 0; i < 125; i++) {
        const depth = 1 - ((i * .618034 + time * .00014 + phase * .7) % 1)
        const angle = i * 2.39996
        const distance = size * (.07 + depth ** 3 * 1.1)
        const px = x + Math.cos(angle) * distance
        const py = y + Math.sin(angle) * distance * .54
        const rock = 1 + depth ** 4 * (9 + i % 17)
        context.fillStyle = `rgba(${109 + i % 44},${83 + i % 32},72,${.18 + depth * .55})`
        context.beginPath()
        for (let side = 0; side < 6; side++) {
          const turn = side * Math.PI / 3 + time * .0003
          const edge = rock * (.72 + Math.sin(side * 17 + i) * .24)
          context.lineTo(px + Math.cos(turn) * edge, py + Math.sin(turn) * edge)
        }
        context.closePath()
        context.fill()
      }
      break
    }
    case 'saturn': {
      const r = radius * .81
      const tilt = -.29 + travel * .17
      glow(context, x, y, r * 2.7, '243,183,108', .25)
      drawSaturn(context, x, y, r, tilt, time * 1.25)
      break
    }
    case 'milky-way':
    case 'deep-space': {
      const deep = scene.type === 'deep-space'
      const spread = size * (deep ? .95 : .47)
      for (let i = 0; i < 34; i++) {
        const angle = i * .37 + time * .000055
        glow(context, x + Math.cos(angle) * spread * (i / 34),
          y + Math.sin(angle) * spread * .34, size * (.08 + i % 5 * .026),
          i % 3 === 0 ? '239,107,163' : i % 3 === 1 ? '83,99,255' : '132,207,255', deep ? .12 : .21)
      }
      for (let i = 0; i < 600; i++) {
        const arm = i % 3 * Math.PI * 2 / 3
        const distance = (i / 600) ** .68 * spread
        const angle = arm + distance / spread * 4.9 + time * .00009 + Math.sin(i * 71) * .32
        const px = x + Math.cos(angle) * distance
        const py = y + Math.sin(angle) * distance * .38 - Math.cos(angle) * distance * .19
        context.fillStyle = `rgba(219,220,255,${.12 + (i % 8) * .07})`
        context.fillRect(px, py, 1 + i % 13 / 13, 1 + i % 13 / 13)
      }
      break
    }
    case 'black-hole': {
      const r = radius * (.58 + travel * .28)
      glow(context, x, y, r * 3.6, '211,74,29', .37)
      glow(context, x, y, r * 1.7, '255,151,66', .62)
      for (let i = 0; i < 27; i++) {
        const ring = r * (1.08 + i * .065)
        orbit(context, x, y, ring, .23, -.19,
          `rgba(255,${104 + i % 11 * 11},67,${.44 - i * .012})`, 1.7)
      }
      context.fillStyle = '#010207'
      context.beginPath()
      context.arc(x, y, r, 0, Math.PI * 2)
      context.fill()
      orbit(context, x, y, r, 1, 0, 'rgba(255,184,101,.78)', 2)
      for (let i = 0; i < 12; i++) {
        orbit(context, x, y, r * (1.12 + i * .074), .23, -.19,
          `rgba(255,${188 - i * 8},85,${.8 - i * .043})`, 2, 0, Math.PI)
      }
      for (let i = 0; i < 100; i++) {
        const distance = r * (1.25 + i % 17 * .075)
        const angle = i * 2.39996 + time * (.00045 + (17 - i % 17) * .00004)
        const px = Math.cos(angle) * distance
        const py = Math.sin(angle) * distance * .23
        if (py < 0 && Math.hypot(px, py) < r) continue
        context.fillStyle = i % 3 ? '#ed933b' : '#fff3bb'
        context.fillRect(x + px * .982 + py * .189, y - px * .189 + py * .982, 2, 1.5)
      }
      break
    }
  }
}

function render(time) {
  journeyFrame = null
  if (document.hidden || marsDialog.open || mapDialog.open) return
  const elapsed = Math.min(50, time - (previousTime ?? time))
  previousTime = time
  const response = 1 - Math.exp(-elapsed / 115)
  progress += (targetProgress - progress) * (reducedMotion ? 1 : response)
  mouse.x += (mouse.targetX - mouse.x) * response
  mouse.y += (mouse.targetY - mouse.y) * response
  const nextScene = getScene(progress)
  if (nextScene.id !== currentScene.id) {
    updateScene(nextScene)
    transition = reducedMotion ? 1 : 0
  }
  transition = Math.min(1, transition + elapsed / 480)
  const visualTime = reducedMotion ? 0 : time
  drawStarfield(visualTime)
  if (transition >= 1) {
    drawScene(ctx, currentScene, visualTime, progress)
  } else {
    sceneContext.clearRect(0, 0, window.innerWidth, window.innerHeight)
    drawScene(sceneContext, previousScene, visualTime, progress)
    ctx.globalAlpha = 1 - ease(transition)
    ctx.drawImage(sceneLayer, 0, 0, window.innerWidth, window.innerHeight)
    sceneContext.clearRect(0, 0, window.innerWidth, window.innerHeight)
    drawScene(sceneContext, currentScene, visualTime, progress)
    ctx.globalAlpha = ease(transition)
    ctx.drawImage(sceneLayer, 0, 0, window.innerWidth, window.innerHeight)
    ctx.globalAlpha = 1
  }
  progressBar.style.transform = `scaleX(${progress})`
  updateTelemetry()
  updateAudio()
  scheduleJourneyFrame()
}

function scheduleJourneyFrame() {
  if (journeyFrame === null && !document.hidden && !marsDialog.open && !mapDialog.open) {
    journeyFrame = requestAnimationFrame(render)
  }
}

function pauseJourneyFrame() {
  if (journeyFrame !== null) cancelAnimationFrame(journeyFrame)
  journeyFrame = null
  previousTime = undefined
}

function resumeJourneyFrame() {
  previousTime = undefined
  scheduleJourneyFrame()
}

function updateTelemetry() {
  altitude.textContent = `${Math.round(420 - progress * 405)} km`
  velocity.textContent = `${(12 + progress * 46.3).toFixed(1)} km/s`
  signal.textContent = `${Math.round(98 - progress * 12)}%`
}

function updateScene(scene) {
  previousScene = currentScene; currentScene = scene
  sceneTitle.classList.remove('scene-in'); sceneKicker.classList.remove('scene-in'); sceneCopy.classList.remove('scene-in')
  void sceneTitle.offsetWidth
  sceneTitle.textContent = scene.title; sceneKicker.textContent = scene.kicker; sceneCopy.textContent = scene.copy
  sceneTitle.style.setProperty('--scene-accent', scene.accent)
  sceneTitle.classList.add('scene-in'); sceneKicker.classList.add('scene-in'); sceneCopy.classList.add('scene-in')
  missionCounter.textContent = `${scene.number} / 10`
  srStatus.textContent = `${scene.number}. ${scene.title}. ${scene.copy}`
  document.querySelectorAll('.scene-nav button').forEach((button) => button.classList.toggle('active', button.dataset.scene === scene.id))
  sceneSelect.value = scene.id
  exploreButton.hidden = !EXPLORE[scene.id]
  if (EXPLORE[scene.id]) exploreButton.innerHTML = `Explore ${EXPLORE[scene.id].label} <span aria-hidden="true">↗</span>`
}

function buildNav() {
  navList.innerHTML = SCENES.map((scene) => `<button type="button" data-scene="${scene.id}" aria-label="Go to ${scene.title}"><span>${scene.number}</span><i>${scene.title}</i></button>`).join('')
  sceneSelect.innerHTML = SCENES.map((scene) => `<option value="${scene.id}">${scene.number} — ${scene.title}</option>`).join('')
  navList.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => jumpTo(button.dataset.scene)))
  sceneSelect.addEventListener('change', () => jumpTo(sceneSelect.value))
  updateScene(SCENES[0])
}

function jumpTo(id) {
  if (marsDialog.open || mapDialog.open) return
  const scene = SCENES.find((item) => item.id === id); if (!scene) return
  targetProgress = scene.range[0] + .004
  window.scrollTo({ top: targetProgress * (document.body.scrollHeight - window.innerHeight), behavior: reducedMotion ? 'auto' : 'smooth' })
}

function syncScroll() {
  if (marsDialog.open || mapDialog.open) return
  targetProgress = clamp(window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight))
}

function drawExploreMars() {
  if (!marsDialog.open || !exploreScene) return
  const { width, height } = marsGlobeArea.getBoundingClientRect()
  if (!width || !height) return
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
  const pixelWidth = Math.round(width * ratio)
  const pixelHeight = Math.round(height * ratio)
  if (marsCanvas.width !== pixelWidth || marsCanvas.height !== pixelHeight) {
    marsCanvas.width = pixelWidth
    marsCanvas.height = pixelHeight
  }
  marsContext.setTransform(ratio, 0, 0, ratio, 0, 0)
  marsContext.clearRect(0, 0, width, height)
  // Fit the entire outer ring, including stroke, at the highest permitted zoom.
  const radius = exploreScene.id === 'saturn'
    ? Math.min((width / 2 - 4) / SATURN_OUTER_RING, (height / 2 - 4) / 1.05) / EXPLORE_MAX_ZOOM * marsZoom
    : Math.min(width * .3, height * .36) * marsZoom
  glow(marsContext, width / 2, height / 2, radius * (exploreScene.id === 'saturn' ? 2.7 : 1.7), exploreScene.config.glow, .32)
  exploreScene.config.render(marsContext, width / 2, height / 2, radius, marsRotation)
  marsControls.querySelector('[data-mars-action="in"]').disabled = marsZoom >= EXPLORE_MAX_ZOOM
  marsControls.querySelector('[data-mars-action="out"]').disabled = marsZoom <= EXPLORE_MIN_ZOOM
}

function openExploreMars() {
  const config = EXPLORE[currentScene.id]
  if (!config || marsDialog.open) return
  exploreScene = { id: currentScene.id, config }
  exploreSnapshot = { scene: currentScene, scrollY: window.scrollY, progress, targetProgress, transition, previousScene, overflow: document.body.style.overflow }
  exploreTitle.textContent = `Explore ${config.label}`
  exploreKicker.textContent = `Mission ${currentScene.number} / Field view`
  marsFacts.innerHTML = config.facts || marsFactsMarkup
  marsFacts.setAttribute('aria-label', `${config.label} facts`)
  marsGlobeArea.setAttribute('aria-label', `${config.label} globe. Drag left or right to rotate. Use the controls below to rotate, zoom, or reset.`)
  marsControls.setAttribute('aria-label', `${config.label} globe controls`)
  marsControls.querySelector('[data-mars-action="left"]').setAttribute('aria-label', `Rotate ${config.label} left`)
  marsControls.querySelector('[data-mars-action="right"]').setAttribute('aria-label', `Rotate ${config.label} right`)
  marsFacts.querySelectorAll('details').forEach((section) => { section.open = false })
  marsInitialRotation = Math.floor((reducedMotion ? 0 : (previousTime ?? performance.now())) * config.speed * .021)
  marsRotation = marsInitialRotation
  marsZoom = 1
  marsDialog.showModal()
  pauseJourneyFrame()
  document.body.style.overflow = 'hidden'
  marsGlobeArea.focus({ preventScroll: true })
  marsFacts.scrollTop = 0
  drawExploreMars()
}

function restoreJourney() {
  if (!exploreSnapshot) return
  document.body.style.overflow = exploreSnapshot.overflow
  window.scrollTo({ top: exploreSnapshot.scrollY, behavior: 'instant' })
  progress = exploreSnapshot.progress
  targetProgress = exploreSnapshot.targetProgress
  transition = exploreSnapshot.transition
  previousScene = exploreSnapshot.previousScene
  currentScene = exploreSnapshot.scene
  exploreSnapshot = null
  exploreScene = null
  marsPointerId = null
  exploreButton.focus({ preventScroll: true })
  resumeJourneyFrame()
}

function openMap(event) {
  if (mapDialog.open || marsDialog.open) return
  mapOpener = event.currentTarget
  mapDestination = null
  mapSnapshot = { scene: currentScene, scrollY: window.scrollY, progress, targetProgress, transition, previousScene, overflow: document.body.style.overflow }
  showMapRoute()
  compareFirst.value = 'earth'
  compareSecond.value = 'mars'
  updateComparison()
  mapRoute.innerHTML = SCENES.map((scene) => `<li><button type="button" data-scene="${scene.id}" ${scene.id === currentScene.id ? 'aria-current="step"' : ''} style="--stop-accent:${scene.accent}"><span class="map-number">${scene.number}</span><span class="map-stop"><strong>${scene.title}</strong>${EXPLORE[scene.id] ? '<small>Explore available</small>' : ''}</span></button></li>`).join('')
  mapDialog.showModal()
  pauseJourneyFrame()
  document.body.style.overflow = 'hidden'
  const activeStop = mapRoute.querySelector('[aria-current="step"]')
  if (activeStop) {
    mapRoute.scrollTop = activeStop.closest('li').offsetTop - mapRoute.offsetTop - (mapRoute.clientHeight - activeStop.offsetHeight) / 2
    activeStop.focus({ preventScroll: true })
  }
}

function showMapRoute() {
  compareView.hidden = true
  compareBack.hidden = true
  mapView.hidden = false
  compareOpen.hidden = false
}

function showComparison() {
  mapView.hidden = true
  compareOpen.hidden = true
  compareView.hidden = false
  compareBack.hidden = false
  compareView.scrollTop = 0
  compareFirst.focus({ preventScroll: true })
}

function updateComparison() {
  if (compareFirst.value === compareSecond.value) return
  for (const option of compareFirst.options) option.disabled = option.value === compareSecond.value
  for (const option of compareSecond.options) option.disabled = option.value === compareFirst.value
  const first = COMPARE_WORLDS[compareFirst.value]
  const second = COMPARE_WORLDS[compareSecond.value]
  const rows = [
    ['Mean diameter', 'km', 'meanDiameterKm', 0],
    ['Mean gravity', 'm/s²', 'gravityMs2', 2],
    ['Sidereal rotation period', 'hours', 'siderealHours', 2],
  ]
  compareResults.innerHTML = rows.map(([label, unit, key, decimals]) => `<div class="compare-row"><h3>${label} <span>(${unit})</span></h3><div class="compare-values"><span><small>${first.name}</small><strong>≈ ${first[key].toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })} ${unit}</strong></span><span><small>${second.name}</small><strong>≈ ${second[key].toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })} ${unit}</strong></span></div></div>`).join('')
  compareSourceLinks.innerHTML = [first, second].map((world) => `<a href="${world.source}" target="_blank" rel="noopener noreferrer">${world.name} fact sheet</a>`).join(' · ')
}

const worldOptions = Object.entries(COMPARE_WORLDS).map(([id, world]) => `<option value="${id}">${world.name}</option>`).join('')
compareFirst.innerHTML = worldOptions
compareSecond.innerHTML = worldOptions
compareFirst.value = 'earth'
compareSecond.value = 'mars'
updateComparison()
compareOpen.addEventListener('click', showComparison)
compareBack.addEventListener('click', () => {
  showMapRoute()
  compareOpen.focus({ preventScroll: true })
})
compareFirst.addEventListener('change', updateComparison)
compareSecond.addEventListener('change', updateComparison)

function closeMap() {
  if (!mapSnapshot) return
  const snapshot = mapSnapshot
  const destination = mapDestination
  mapSnapshot = null
  mapDestination = null
  document.body.style.overflow = snapshot.overflow
  if (destination) {
    // The dialog is closed and the scroll lock is released before jumpTo runs.
    jumpTo(destination)
  } else {
    window.scrollTo({ top: snapshot.scrollY, behavior: 'instant' })
    currentScene = snapshot.scene
    progress = snapshot.progress
    targetProgress = snapshot.targetProgress
    transition = snapshot.transition
    previousScene = snapshot.previousScene
    mapOpener.focus({ preventScroll: true })
  }
  mapOpener = null
  resumeJourneyFrame()
}

mapButtons.forEach((button) => button.addEventListener('click', openMap))
mapClose.addEventListener('click', () => mapDialog.close())
mapDialog.addEventListener('close', closeMap)
mapRoute.addEventListener('click', (event) => {
  const id = event.target.closest('button[data-scene]')?.dataset.scene
  if (!id || !mapDialog.open || mapDestination) return
  mapDestination = id
  mapDialog.close()
})

function controlMars(action) {
  if (action === 'left') marsRotation -= 18
  if (action === 'right') marsRotation += 18
  if (action === 'in') marsZoom = Math.min(EXPLORE_MAX_ZOOM, Math.round((marsZoom + .15) * 100) / 100)
  if (action === 'out') marsZoom = Math.max(EXPLORE_MIN_ZOOM, Math.round((marsZoom - .15) * 100) / 100)
  if (action === 'reset') { marsRotation = marsInitialRotation; marsZoom = 1 }
  drawExploreMars()
}

exploreButton.addEventListener('click', openExploreMars)
marsContinue.addEventListener('click', () => marsDialog.close())
marsDialog.addEventListener('close', restoreJourney)
marsControls.addEventListener('click', (event) => {
  const action = event.target.closest('[data-mars-action]')?.dataset.marsAction
  if (action) controlMars(action)
})
marsGlobeArea.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || marsPointerId !== null) return
  marsPointerId = event.pointerId
  marsPointerX = event.clientX
  marsGlobeArea.setPointerCapture(event.pointerId)
})
marsGlobeArea.addEventListener('pointermove', (event) => {
  if (event.pointerId !== marsPointerId) return
  const delta = event.clientX - marsPointerX
  marsPointerX = event.clientX
  if (delta) { marsRotation -= delta * .8; drawExploreMars() }
})
marsGlobeArea.addEventListener('lostpointercapture', () => { marsPointerId = null })
marsGlobeArea.addEventListener('pointerup', (event) => {
  if (event.pointerId === marsPointerId) marsGlobeArea.releasePointerCapture(event.pointerId)
})
new ResizeObserver(drawExploreMars).observe(marsGlobeArea)

function initAudio() {
  if (audioContext) return
  audioContext = new (window.AudioContext || window.webkitAudioContext)()
  masterGain = audioContext.createGain(); masterGain.gain.value = 0; masterGain.connect(audioContext.destination)
  droneGain = audioContext.createGain(); pulseGain = audioContext.createGain(); launchGain = audioContext.createGain()
  droneOsc = audioContext.createOscillator(); droneOsc.type = 'sine'; droneOsc.frequency.value = 42
  pulseOsc = audioContext.createOscillator(); pulseOsc.type = 'triangle'; pulseOsc.frequency.value = 88
  launchOsc = audioContext.createOscillator(); launchOsc.type = 'sawtooth'; launchOsc.frequency.value = 120
  droneOsc.connect(droneGain).connect(masterGain); pulseOsc.connect(pulseGain).connect(masterGain); launchOsc.connect(launchGain).connect(masterGain)
  droneGain.gain.value = .05; pulseGain.gain.value = .018; launchGain.gain.value = 0
  droneOsc.start(); pulseOsc.start(); launchOsc.start()
}

function toggleAudio() {
  initAudio(); audioEnabled = !audioEnabled
  if (audioContext.state === 'suspended') audioContext.resume()
  masterGain.gain.setTargetAtTime(audioEnabled ? .22 : 0, audioContext.currentTime, .18)
  audioButton.setAttribute('aria-pressed', String(audioEnabled)); audioLabel.textContent = audioEnabled ? 'Audio on' : 'Audio off'; audioButton.classList.toggle('is-on', audioEnabled)
}

function updateAudio() {
  if (!audioContext || !audioEnabled) return
  const launch = currentScene.type === 'launch' ? Math.sin(sceneProgress(SCENES[1]) * Math.PI) : 0
  const deep = clamp((progress - .86) / .14)
  const now = audioContext.currentTime
  droneOsc.frequency.setTargetAtTime(38 + deep * 16, now, .12)
  pulseOsc.frequency.setTargetAtTime(76 + progress * 42, now, .12)
  launchOsc.frequency.setTargetAtTime(90 + launch * 180, now, .08)
  launchGain.gain.setTargetAtTime(launch * .06, now, .1)
}

window.addEventListener('scroll', syncScroll, { passive: true })
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseJourneyFrame()
  else resumeJourneyFrame()
})
window.addEventListener('resize', scheduleResize)
window.addEventListener('pointermove', (event) => { if (marsDialog.open || mapDialog.open || reducedMotion || event.pointerType === 'touch') return; mouse.targetX = event.clientX / window.innerWidth * 2 - 1; mouse.targetY = event.clientY / window.innerHeight * 2 - 1 })
window.addEventListener('keydown', (event) => {
  if (mapDialog.open) return
  if (marsDialog.open) {
    const action = { ArrowLeft: 'left', ArrowRight: 'right', '+': 'in', '=': 'in', '-': 'out', '0': 'reset' }[event.key]
    if (action) { event.preventDefault(); controlMars(action) }
    return
  }
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    const focusedControl = event.target instanceof Element && event.target.closest('input, select, textarea, button, a, [contenteditable], [role="slider"], [role="spinbutton"], [role="combobox"], [role="listbox"], [role="textbox"]')
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || focusedControl) return
    event.preventDefault()
    const index = SCENES.findIndex((scene) => scene.id === currentScene.id)
    jumpTo(SCENES[Math.max(0, Math.min(SCENES.length - 1, index + (event.key === 'ArrowRight' ? 1 : -1)))].id)
  }
  if (event.key.toLowerCase() === 'r') {
    const typing = event.target instanceof Element && event.target.closest('input, textarea, [contenteditable]')
    if (!typing && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey) recenter.click()
  }
})
audioButton.addEventListener('click', toggleAudio)
recenter.addEventListener('click', () => { mouse.targetX = 0; mouse.targetY = 0 })
window.addEventListener('pointerdown', () => { if (audioEnabled) initAudio() }, { once: true })

buildNav(); resizeCanvas(); syncScroll(); scheduleJourneyFrame()
