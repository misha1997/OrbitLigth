import { CELESTIAL_BODIES, ORBIT_GUIDES } from "./missionOrbitData";

export function orbitSceneGeometry(points, body, frame, focusedIndex = null, libration = null, encounter = false) {
  const rotated = Boolean(points[0]?.scenePosition && frame === "Sun–Earth rotating ecliptic");
  const localIndex = focusedIndex === null ? null : Math.min(focusedIndex, points.length - 1);
  const start = localIndex === null ? 0 : Math.max(0, localIndex - 20);
  const end = localIndex === null ? points.length : Math.min(points.length, localIndex + 21);
  const section = points.slice(start, end);
  const path = section.map(point => rotated ? point.scenePosition : point.position);
  const planet = CELESTIAL_BODIES[body];
  const maxRadius = Math.max(...path.map(position => Math.hypot(...position)), 1);
  const earth = focusedIndex === null && rotated && section[0]?.sceneEarth ? section.map(point => point.sceneEarth) : [];
  const includeBody = encounter || (focusedIndex === null && (!rotated || earth.length > 0)) || (body !== "sun" && !rotated && maxRadius < planet.radius * 30);
  const coordinates = includeBody ? [...path, ...earth, [0, 0, 0]] : path;
  const limits = [0, 1, 2].map(axis => {
    const range = coordinates.map(position => position[axis]);
    const radius = includeBody ? planet.radius : 0;
    return [Math.min(-radius || Infinity, ...range), Math.max(radius || -Infinity, ...range)];
  });
  const origin = limits.map(([low, high]) => (low + high) / 2);
  const span = Math.max(...limits.map(([low, high]) => high - low), 1);
  const scale = 19 / span;
  // Fit in a local coordinate system so a close view of a distant probe retains depth precision.
  const project = ([x, y, z]) => [(x - origin[0]) * scale, (z - origin[2]) * scale, (origin[1] - y) * scale];
  const guides = body === "sun" && includeBody && !rotated ? ORBIT_GUIDES.filter(orbit => orbit.radius <= maxRadius * 1.06 && orbit.radius >= span * 0.065) : [];
  return {
    path: path.map(project), start, end, scale, center: project([0, 0, 0]),
    radius: planet.radius * scale, planet, includeBody, guides, rotated, earth: earth.map(project),
    // A nominal distance marker on the Sun–Earth line, not a second track.
    librationPoint: rotated && libration ? project([libration === "L1" ? 1500000 : -1500000, 0, 0]) : null,
  };
}

export function orbitMeasurement(value, locale) {
  const digits = value < 1 ? 3 : (value < 100 ? 1 : 0);
  return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value);
}
