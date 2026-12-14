import { useMemo } from "react";

export default function MissionOrbitProjection({ geometry, index, accent = "#74d9eb", label }) {
  const { plot, scale, line, history } = useMemo(() => {
    const path = geometry.path;
    const span = [0, 1, 2].map(axis => {
      const coordinates = path.map(point => point[axis]);
      return Math.max(...coordinates) - Math.min(...coordinates);
    });
    const vertical = span[1] > span[2] * 1.45 ? 1 : 2;
    const points = geometry.includeBody ? [...path, ...geometry.earth, geometry.center] : path;
    const bounds = [0, vertical].map(axis => {
      const values = points.map(point => point[axis]);
      if (geometry.includeBody) values.push(geometry.center[axis] + geometry.radius, geometry.center[axis] - geometry.radius);
      return [Math.min(...values), Math.max(...values)];
    });
    const scale = Math.min(760 / Math.max(bounds[0][1] - bounds[0][0], 1), 376 / Math.max(bounds[1][1] - bounds[1][0], 1));
    const [cx, cy] = bounds.map(([lo, hi]) => (lo + hi) / 2);
    const plot = position => [430 + (position[0] - cx) * scale, 225 - (position[vertical] - cy) * scale];
    return { plot, scale, line: path.map(plot).join(" "), history: path.map(plot) };
  }, [geometry]);
  const cursor = Math.max(0, Math.min(index - geometry.start, history.length - 1));
  const [cx, cy] = plot(geometry.center);
  const [sx, sy] = history[cursor];
  const libration = geometry.librationPoint && plot(geometry.librationPoint);
  const earth = geometry.earth[cursor] && plot(geometry.earth[cursor]);
  return <svg className="mission-orbit-plot" viewBox="0 0 860 450" role="img" aria-label={label}>
    <path d="M0 112.5H860 M0 225H860 M0 337.5H860 M215 0V450 M430 0V450 M645 0V450" stroke="#7894aa" opacity=".18" />
    {geometry.guides.map(guide => <circle key={guide.radius} cx={cx} cy={cy} r={guide.radius * geometry.scale * scale}
      stroke="#7894aa" opacity=".44" fill="none" />)}
    {geometry.includeBody && <circle cx={cx} cy={cy} r={Math.max(4, geometry.radius * scale)} fill="#b6a388" opacity=".8" />}
    {libration && <circle cx={libration[0]} cy={libration[1]} r="5" fill="#e7b974" />}
    {earth && <circle cx={earth[0]} cy={earth[1]} r="5" fill="#5ab5ed" />}
    <polyline points={line} fill="none" stroke="#7597ac" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    {cursor > 0 && <polyline points={history.slice(0, cursor + 1).join(" ")} fill="none" stroke={accent}
      strokeWidth="2.5" vectorEffect="non-scaling-stroke" />}
    <circle cx={sx} cy={sy} r="6" fill="#e5fcff" stroke={accent} strokeWidth="3" />
  </svg>;
}
