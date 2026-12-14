import fs from "node:fs";
import path from "node:path";
import { CELESTIAL_BODIES, earthOrbitFromElements, nearestOrbitSample, ORBIT_MISSIONS, rotateToSunLine } from "./missionOrbitData";
import { orbitSceneGeometry } from "./missionOrbitGeometry";

function readSnapshot(key) {
  return JSON.parse(fs.readFileSync(path.resolve(__dirname, `../../public/data/mission-orbits/${key}.json`), "utf8"));
}

test.each(Object.entries(ORBIT_MISSIONS))("%s has a usable reference-frame snapshot", (key, spec) => {
  const data = readSnapshot(key);
  if (spec.catalog) {
    const result = earthOrbitFromElements(data.omm, 0, true);
    expect(result.frame).toBe("TEME");
    expect(result.trajectory).toHaveLength(241);
    expect(Math.hypot(...result.trajectory[0].position)).toBeGreaterThan(CELESTIAL_BODIES.earth.radius);
    return;
  }
  expect(data.center).toBe(spec.center);
  const points = data.rows.map(([time, x, y, z], index) => {
    const position = [x, y, z];
    const reference = (data.sun || data.earth)?.[index];
    return { time, position, scenePosition: reference && rotateToSunLine(position, reference), sceneEarth: data.earth && rotateToSunLine(reference, reference) };
  });
  expect(points.length).toBeGreaterThan(180);
  expect(points.every((point, index) => index === 0 || point.time > points[index - 1].time)).toBe(true);
  const frame = data.sun || data.earth ? "Sun–Earth rotating ecliptic" : "ICRF ecliptic J2000";
  const view = orbitSceneGeometry(points, data.center, frame, null, spec.libration);
  expect(view.path.every(point => point.every(Number.isFinite))).toBe(true);
  expect(view.rotated).toBe(Boolean(spec.libration || data.earth));
  if (data.earth) {
    expect(view.earth).toHaveLength(points.length);
    expect(view.includeBody).toBe(true);
    expect(view.librationPoint).toBeNull();
    expect(Math.abs(points.at(-1).scenePosition[1])).toBeGreaterThan(Math.abs(points[0].scenePosition[1]) * 10);
  }
  if (spec.libration) expect(view.librationPoint.every(Number.isFinite)).toBe(true);
});

const encounters = Object.entries(ORBIT_MISSIONS).flatMap(([key, { milestones }]) =>
  (milestones || []).filter(item => item.encounter).map(item => [`${key}-${item.encounter}`]));

test.each(encounters)("%s has an independent 15-minute track and a closest sample", key => {
  const data = readSnapshot(key);
  const samples = data.rows.map(([time, x, y, z]) => ({ time, position: [x, y, z] }));
  expect(samples).toHaveLength(193);
  expect(samples.every((sample, index) => index === 0 || sample.time - samples[index - 1].time === 900)).toBe(true);
  const index = nearestOrbitSample(samples, data.closest);
  expect(index).toBeGreaterThan(0);
  expect(index).toBeLessThan(samples.length - 1);
  const view = orbitSceneGeometry(samples, data.center, "ICRF ecliptic J2000", index, null, true);
  expect(view.includeBody).toBe(true);
  expect(Math.hypot(...samples[index].position)).toBeGreaterThan(CELESTIAL_BODIES[data.center].radius);
});
