# AMIR SAEID DEHGHAN — Website 3

An original, drivable 3D portfolio world inspired by the interaction concept of Bruno Simon's portfolio.

## Experience
- Full-screen Three.js world with a follow camera and a controllable vehicle.
- Keyboard controls (WASD / arrows), boost (Shift), jump (Space), interact (Enter), and map (M).
- Touch-friendly mobile driving controls.
- Seven explorable destinations: About, Expertise, Courses & Certifications, Portfolio, Websites & Projects, My Books, and Contact.
- 34 project landmarks, each represented by a 3D object themed around its subject.
- Responsive editorial interface and accessible HTML content panels.

## Tech
Three.js, WebGL, ES modules, vanilla JavaScript and CSS. No build step required; deployed as a static GitHub Pages site.

## Vehicle asset
The app attempts to load the Khronos glTF Sample Assets CarConcept model. A detailed procedural sports-car fallback is included so the experience remains usable if the external model is unavailable. The model is used as a vehicle visual; driving dynamics are implemented in the app.

## Controls
- WASD / Arrow keys: drive and steer
- Shift: boost
- Space: jump
- Enter: interact with a nearby destination or project
- M: toggle world map
- Mobile: on-screen steering and pedals

## Deployment
In repository Settings → Pages, set Build and deployment → Source to **GitHub Actions**. Then rerun the **Deploy Website 3 to GitHub Pages** workflow from the Actions tab.

The original portfolio at https://amirsaeiddehghan.ir/ is not modified by this repository.
