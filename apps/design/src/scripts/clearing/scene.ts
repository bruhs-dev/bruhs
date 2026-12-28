import { CircleGeometry, Mesh, MeshBasicMaterial, OrthographicCamera, Scene, WebGLRenderer } from "three";
import { landscape, marker } from "./landscape";
import { paint } from "./paint";
import { traveler } from "./traveler";

const elevation = 38 * Math.PI / 180;
const home = { x: -0.94, z: 1.38 };
const directions: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
};

// Steer around the boulders on the left and the marker on the right.
function walkable(x: number, z: number) {
  const left = Math.max(-5.4, -2.95 - Math.abs(z + 2.3) * 0.72);
  const right = Math.min(4.7, marker.x - 1.6 + Math.max(0, Math.abs(z - marker.z) - 1) * 0.84);
  return Math.max(left, Math.min(right, x));
}

export function start(host: HTMLElement, context: WebGL2RenderingContext, signal: AbortSignal) {
  const canvas = host.querySelector("canvas")!;
  const status = host.querySelector<HTMLElement>("[data-position]")!;
  const wind = host.querySelector<HTMLInputElement>('[name="Wind"]')!;
  const light = host.querySelector<HTMLInputElement>('[name="Dappled light"]')!;
  const blades = host.querySelector<HTMLInputElement>('[name="Grass"]')!;
  const coarse = host.querySelector<HTMLInputElement>('[name="Bigger pixels"]')!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({ canvas, context });
  const scene = new Scene();
  const camera = new OrthographicCamera(-10, 10, 6.25, -6.25, 0.1, 60);
  camera.position.set(0, 30 * Math.sin(elevation), 30 * Math.cos(elevation));
  camera.lookAt(0, 0, 0);
  const { material, sun, wind: breeze } = paint();
  const { plane, maps, solid, grass } = landscape();
  const meadow = grass.mesh(material);
  const hero = traveler(material);
  const shadow = new Mesh(new CircleGeometry(1, 12), new MeshBasicMaterial({ color: 0x0b1834, transparent: true, opacity: 0.64 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.rotation.z = -0.55;
  shadow.scale.set(1.14, 0.49, 1);
  scene.add(plane, meadow, solid.mesh(material), shadow, hero.root);

  let x = home.x, z = home.z, target = home;
  let time = 0, distance = 0, attack = 1;
  let visible = false, frame = 0, last = 0;
  function draw() {
    const width = coarse.checked ? 192 : 384;
    if (canvas.width !== width) renderer.setSize(width, width * 5 / 8, false);
    breeze.value = time;
    sun.value = Number(light.checked);
    plane.material.map = maps[light.checked ? 0 : 1];
    meadow.visible = blades.checked;
    hero.root.position.set(x, 0, z);
    shadow.position.set(x + 0.51, 0.02, z + 0.35);
    const walking = x !== target.x || z !== target.z;
    hero.pose(time, walking ? Math.sin(distance * 5) : 0, attack === 1 ? 0 : reduced.matches ? 0.52 : attack);
    renderer.render(scene, camera);
  }

  function schedule() {
    if (!visible || document.hidden || frame) return;
    if (wind.checked || x !== target.x || z !== target.z || attack < 1) frame = requestAnimationFrame(tick);
    else last = 0;
  }

  function tick(now: number) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.08) : 0;
    if (!last || dt >= 1 / 30) {
      last = now;
      if (wind.checked) time += dt;
      attack = Math.min(1, attack + dt / 0.48);
      const dx = target.x - x, dz = target.z - z;
      const remaining = Math.hypot(dx, dz);
      const step = dt * 6;
      distance += Math.min(step, remaining);
      if (remaining <= step) ({ x, z } = target);
      else {
        z += dz * step / remaining;
        x = walkable(x + dx * step / remaining, z);
      }
      draw();
    }
    schedule();
  }

  function refresh() {
    draw();
    schedule();
  }
  function reset() {
    wind.checked = !reduced.matches;
    light.checked = blades.checked = true;
    coarse.checked = false;
    target = home;
    ({ x, z } = home);
    hero.root.scale.x = 1;
    attack = 1;
    time = distance = 0;
    status.textContent = "On the path, left of the stone marker.";
    refresh();
  }

  function move(toX: number, toZ: number) {
    const depth = Math.max(-5, Math.min(6.5, toZ));
    target = { x: walkable(toX, depth), z: depth };
    if (target.x !== x) hero.root.scale.x = Math.sign(target.x - x);
    if (reduced.matches) ({ x, z } = target);
    const row = target.z < -1 ? "Far" : target.z > 3 ? "Near" : "Middle";
    const side = target.x < -0.5 ? "left" : target.x > 0.5 ? "right" : "center";
    status.textContent = `${row} ${side} of the clearing.`;
    refresh();
  }

  function strike() {
    attack = 0;
    status.textContent = `Sword swing to the ${hero.root.scale.x > 0 ? "right" : "left"} with a gold arc and sparks.`;
    refresh();
  }

  canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    move(((event.clientX - rect.left) / rect.width - 0.5) * 20, ((event.clientY - rect.top) / rect.height - 0.5) * 12.5 / Math.sin(elevation));
  }, { signal });
  canvas.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const step = directions[event.key];
    if (step) {
      event.preventDefault();
      move(target.x + step[0] * 0.8, target.z + step[1] * 0.8);
    } else if (event.key === " ") {
      event.preventDefault();
      if (!event.repeat) strike();
    }
  }, { signal });
  host.querySelector("[data-attack]")!.addEventListener("click", strike, { signal });
  host.querySelector("[data-reset]")!.addEventListener("click", reset, { signal });
  host.addEventListener("change", refresh, { signal });
  reduced.addEventListener("change", () => {
    wind.checked = !reduced.matches;
    ({ x, z } = target);
    refresh();
  }, { signal });

  function suspend() {
    cancelAnimationFrame(frame);
    frame = last = 0;
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else suspend();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", () => document.hidden ? suspend() : schedule(), { signal });
  signal.addEventListener("abort", () => {
    observer.disconnect();
    suspend();
    scene.traverse((object) => {
      if (object instanceof Mesh) object.geometry.dispose();
    });
    for (const map of maps) map.dispose();
    plane.material.dispose();
    shadow.material.dispose();
    material.dispose();
    renderer.dispose();
  }, { once: true });
  reset();
}
