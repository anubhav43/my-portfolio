import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Box, Cylinder, iso, points } from './iso';

const CYAN = ['#7ff0ff', '#1fa9c4', '#45ddf2'];
const BLUE = ['#86a8ff', '#2d50cf', '#4f7dff'];
const VIOLET = ['#cdbcff', '#6f4fd8', '#a98dff'];

const NODES = {
  pipeline: { name: 'CI/CD pipeline', text: 'Builds each change into a container and delivers it to the servers.' },
  alb: { name: 'Load balancer', text: 'Takes in HTTPS traffic and spreads it across the servers.' },
  compute: { name: 'Compute', text: 'The servers that run the application.' },
  database: { name: 'Database', text: 'Keeps the data on a private network, away from the internet.' },
  storage: { name: 'Object storage', text: 'Holds images and files outside the servers.' },
  iam: { name: 'IAM', text: 'Decides what each person and service is allowed to touch.' },
};

/** A piece of the drawing that can be hovered, tapped or reached with Tab. */
function SceneNode({ id, at, ringRadius = 1.5, order, selected, onSelect, children }) {
  const [cx, cy] = iso(...at);
  return (
    <motion.g
      className="scene-node"
      role="button" tabIndex={0}
      aria-label={`${NODES[id].name}. ${NODES[id].text}`}
      aria-pressed={selected === id}
      onMouseEnter={() => onSelect(id)} onFocus={() => onSelect(id)} onClick={() => onSelect(id)}
      onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && (event.preventDefault(), onSelect(id))}
      initial={{ opacity: 0, y: -46 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + order * 0.1, type: 'spring', stiffness: 150, damping: 17 }}
    >
      <ellipse className="ring" cx={cx} cy={cy} rx={ringRadius * 39} ry={ringRadius * 22.6} fill="none" stroke="#f0f3ff" strokeWidth="2" strokeDasharray="5 5" />
      <motion.g animate={{ y: selected === id ? -9 : 0 }} transition={{ type: 'spring', stiffness: 320, damping: 20 }}>
        {children}
      </motion.g>
    </motion.g>
  );
}

/** Dashed track on the ground, with packets travelling along it. */
function Route({ from, to, color, play, count = 2, duration = 2.2, delay = 0 }) {
  const a = iso(...from);
  const b = iso(...to);
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeOpacity=".45" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      {play && Array.from({ length: count }, (_, i) => (
        <motion.ellipse
          key={i} rx="6.5" ry="4" fill={color}
          initial={{ x: a[0], y: a[1], opacity: 0 }}
          animate={{ x: b[0], y: b[1], opacity: [0, 1, 1, 0] }}
          transition={{ duration, delay: delay + (i * duration) / count, repeat: Infinity, ease: 'linear', opacity: { duration, delay: delay + (i * duration) / count, repeat: Infinity, times: [0, 0.15, 0.85, 1] } }}
        />
      ))}
    </g>
  );
}

function ShippingContainer({ colors }) {
  const ribs = [0.3, 0.6, 0.9, 1.2];
  return (
    <g>
      <Box x={0} y={0} z={0.35} w={1.5} d={0.95} h={0.85} colors={colors} />
      {ribs.map((rib) => <polyline key={rib} points={points([rib, 0.95, 1.1], [rib, 0.95, 0.45])} stroke="#060a20" strokeOpacity=".35" strokeWidth="2.5" fill="none" />)}
    </g>
  );
}

/** Containers riding the conveyor towards the servers. */
function Conveyor({ play }) {
  const start = iso(-3.4, 5.02);
  const end = iso(3.3, 5.02);
  const boxes = [CYAN, VIOLET, BLUE];
  const duration = 10.5;
  return (
    <g>
      <Box x={-3.4} y={4.8} w={7.9} d={1.4} h={0.3} colors={['#26347c', '#141d4e', '#1a2560']} />
      {Array.from({ length: 15 }, (_, i) => (
        <polyline key={i} points={points([-3.1 + i * 0.52, 4.92, 0.3], [-3.1 + i * 0.52, 6.08, 0.3])} stroke="#3d4fa6" strokeWidth="2.5" />
      ))}
      {boxes.map((colors, i) => {
        const at = (share) => [start[0] + (end[0] - start[0]) * share, start[1] + (end[1] - start[1]) * share];
        const still = at(0.06 + i * 0.36);
        if (!play) return <g key={i} transform={`translate(${still})`}><ShippingContainer colors={colors} /></g>;
        const shared = { duration, delay: (-i * duration) / 3, repeat: Infinity, ease: 'linear' };
        return (
          <motion.g
            key={i}
            initial={{ x: start[0], y: start[1], opacity: 0 }}
            animate={{ x: end[0], y: end[1], opacity: [0, 1, 1, 0] }}
            transition={{ ...shared, opacity: { ...shared, times: [0, 0.08, 0.9, 1] } }}
          >
            <ShippingContainer colors={colors} />
          </motion.g>
        );
      })}
    </g>
  );
}

function ServerStack() {
  return [0, 1, 2].map((level) => {
    const z = 0.15 + level * 1.05;
    return (
      <g key={level}>
        <Box x={5} y={3.6} z={z} w={3} d={3} h={0.82} colors={level === 2 ? BLUE : ['#1a2560', '#2d50cf', '#4f7dff']} />
        {[0, 1, 2].map((led) => (
          <polygon key={led} fill={led === level ? '#45ddf2' : '#0a1030'} points={points([5.3 + led * 0.4, 6.6, z + 0.52], [5.55 + led * 0.4, 6.6, z + 0.52], [5.55 + led * 0.4, 6.6, z + 0.3], [5.3 + led * 0.4, 6.6, z + 0.3])} />
        ))}
        <polygon fill="#0a1030" fillOpacity=".45" points={points([6.7, 6.6, z + 0.5], [7.75, 6.6, z + 0.5], [7.75, 6.6, z + 0.32], [6.7, 6.6, z + 0.32])} />
      </g>
    );
  });
}

function Label({ at, children }) {
  const [x, y] = iso(...at);
  return <text className="scene-label" x={x} y={y}>{children}</text>;
}

/** The animated infrastructure drawing in the hero. */
export default function CloudScene() {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const play = visible && !reduced;
  const node = { selected, onSelect: setSelected };

  return (
    <figure ref={ref} className="w-full" onMouseLeave={() => setSelected(null)}>
      <svg viewBox="-270 -52 666 458" className="block h-auto w-full overflow-visible" role="group" aria-label="Drawing of a cloud setup: a pipeline delivers containers to servers, which sit behind a load balancer and use a database, object storage and IAM.">
        {/* Regional services, outside the VPC */}
        <Box x={4.4} y={-2.7} z={-0.3} w={7} d={3} h={0.3} colors={['#1b1f5c', '#0d1238', '#11174a']} stroke="#4a3fa0" />
        {/* VPC */}
        <Box x={4} y={1.5} z={-0.3} w={9} d={9.6} h={0.3} colors={['#13205a', '#0b1238', '#0f184a']} stroke="#33479c" />
        <polygon points={points([4.35, 7.6], [12.65, 7.6], [12.65, 10.75], [4.35, 10.75])} fill="#45ddf2" fillOpacity=".07" stroke="#45ddf2" strokeOpacity=".5" strokeDasharray="6 6" strokeWidth="1.5" />

        <Route from={[6.5, 14.2]} to={[6.5, 10.2]} color="#45ddf2" play={play} />
        <Route from={[6.5, 8.6]} to={[6.5, 6.9]} color="#45ddf2" play={play} count={1} duration={1.1} />
        <Route from={[6.5, 3.4]} to={[6.5, 0]} color="#a98dff" play={play} count={1} duration={1.9} delay={0.5} />
        <Route from={[8.2, 5.1]} to={[10, 5.1]} color="#a98dff" play={play} count={1} duration={1.2} delay={0.3} />

        <SceneNode id="storage" at={[6.5, -1.2]} ringRadius={1.25} order={3} {...node}>
          <Cylinder x={6.5} y={-1.2} r={0.72} h={1.3} taper={1.3} side="#8a6bea" top="#cdbcff" />
          <ellipse cx={iso(6.5, -1.2)[0]} cy={iso(6.5, -1.2, 1.3)[1]} rx="29" ry="16.5" fill="#4b349f" />
        </SceneNode>
        <SceneNode id="iam" at={[10.2, -1.2]} ringRadius={1.25} order={4} {...node}>
          <Box x={9.5} y={-1.9} w={1.4} d={1.4} h={0.3} colors={VIOLET} />
          <g transform={`translate(${iso(10.2, -1.2, 1.35)})`}>
            <path d="M0-31 24-21V2C24 17 13 27 0 33-13 27-24 17-24 2V-21Z" fill="#a98dff" stroke="#e4dbff" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cy="-7" r="7" fill="#0a1030" /><path d="M-4-3h8l2 17h-12Z" fill="#0a1030" />
          </g>
        </SceneNode>
        <SceneNode id="pipeline" at={[0.4, 5.5]} ringRadius={0} order={0} {...node}><Conveyor play={play} /></SceneNode>
        <SceneNode id="compute" at={[6.5, 5.1]} ringRadius={2.3} order={1} {...node}><ServerStack /></SceneNode>
        <SceneNode id="database" at={[11.2, 5.1]} ringRadius={1.45} order={2} {...node}>
          {[0, 1, 2].map((disk) => <Cylinder key={disk} x={11.2} y={5.1} z={0.05 + disk * 0.62} r={0.95} h={0.5} side="#8a6bea" top={disk === 2 ? '#cdbcff' : '#5b41b8'} />)}
        </SceneNode>
        <SceneNode id="alb" at={[6.5, 9.4]} ringRadius={1.7} order={2} {...node}>
          <Box x={5.1} y={8.8} w={2.8} d={1.2} h={0.75} colors={CYAN} />
          {[5.55, 6.5, 7.45].map((x) => <polyline key={x} points={points([x, 9.78, 0.76], [x, 9.05, 0.76], [x - 0.2, 9.3, 0.76], [x, 9.05, 0.76], [x + 0.2, 9.3, 0.76])} fill="none" stroke="#0a1030" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />)}
        </SceneNode>

        <g aria-hidden="true" pointerEvents="none">
          <Label at={[-0.6, 5.5, 2.35]}>CI/CD</Label>
          <Label at={[6.5, 5.1, 4.55]}>EC2</Label>
          <Label at={[6.5, -1.2, 2.5]}>S3</Label>
          <Label at={[10.2, -1.2, 2.7]}>IAM</Label>
          <Label at={[11.2, 5.1, 2.9]}>RDS</Label>
          <Label at={[8.7, 9.4, -0.05]}>ALB</Label>
          <Label at={[6.5, 14.2, -0.95]}>Users</Label>
          <Label at={[11.9, 9.9, 0]}>VPC</Label>
        </g>
      </svg>
      <figcaption aria-live="polite" className="mx-auto mt-2 min-h-[4.800em] max-w-md text-center text-balance text-base leading-normal sm:min-h-[3em]">
        {selected ? <><strong className="text-snow">{NODES[selected].name}:</strong> {NODES[selected].text}</> : 'Select any part to see what it does.'}
      </figcaption>
    </figure>
  );
}
