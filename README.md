# AMIR SAEID DEHGHAN — Website 3

A drivable, full-screen 3D portfolio world built with Three.js and inspired by the interactive portfolio concept of Bruno Simon. This is an original implementation and visual identity; it is not a copy of the reference source code.

## Experience
- A stylized, landscaped 3D world with custom road geometry, road markings, hubs, signs, plaza, pavilion, trees, lamps, grass and environmental lighting.
- A detailed PBR GLB sports car with custom rotating wheel assemblies, front steering, chase camera, acceleration, reverse, braking, arcade handling and boost.
- Thirty-five project destinations represented by subject-specific 3D models and curated 3D markers rather than emoji icons.
- Real GLB subject models for automotive, brain, eye, camera, phone, cat, console, controller, tree, atom, robot and microphone themes, plus custom 3D book, house and globe models.
- Seven explorable information destinations: About, Expertise, Courses & Certifications, Portfolio, Websites & Projects, My Books and Contact.
- Responsive interface, touch driving controls, world map, project details, keyboard navigation and an optional synthesized engine sound.

## Controls
- WASD / Arrow keys: drive and steer
- Shift: boost
- B or Ctrl: brake
- Enter or E: interact with a nearby destination or project
- M: toggle the world map
- L: toggle engine sound
- Escape: close open panels
- Touch: on-screen steering and pedals
- Pointer drag: orbit the chase camera

## Technology
Three.js, WebGL, GLTFLoader, ES modules, vanilla JavaScript and CSS. No build step is required.

## 3D assets
Several subject-specific GLB models are sourced from the Mint CC0 model library and loaded directly at runtime. The vehicle uses a detailed GLB model with separately animated wheel assemblies. The Earth globe uses a public Three.js sample texture. Custom scene architecture, environment elements, 3D signs, book and house displays are built in Three.js.

## Deployment
GitHub Pages deploys from the `main` branch through `.github/workflows/pages.yml`.

Live site: https://saaeiddev.github.io/Amir-Saeid-Dehghan-Website-3/

The original personal website at https://amirsaeiddehghan.ir/ is separate and is not modified by this repository.
