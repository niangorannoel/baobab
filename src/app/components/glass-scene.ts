import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, viewChild } from '@angular/core';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Objet 3D en verre translucide : un « baobab » abstrait (tronc + branches en métal + nœuds en verre).
 * Rotation lente et suivi léger de la souris. Tout est procédural : aucun asset à charger.
 */
@Component({
  selector: 'app-glass-scene',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `:host { display: block; width: 100%; height: 100%; } canvas { width: 100%; height: 100%; display: block; }`,
})
export class GlassSceneComponent implements AfterViewInit, OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);

  private frame = 0;
  private renderer?: THREE.WebGLRenderer;
  private resizeObserver?: ResizeObserver;
  private onPointer = (e: PointerEvent) => {
    this.target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
    this.target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
  };
  private readonly target = { x: 0, y: 0 };

  ngAfterViewInit(): void {
    const canvas = this.canvas().nativeElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    this.renderer = renderer;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.4, 10);

    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, transmission: 0.92, thickness: 1.4, ior: 1.45, transparent: true, opacity: 0.95 });
    const glassOrange = new THREE.MeshPhysicalMaterial({ color: 0xd56c38, roughness: 0.18, transmission: 0.7, thickness: 1.2, ior: 1.35, transparent: true, opacity: 0.95 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x1c1c1c, metalness: 1, roughness: 0.28 });

    const tree = new THREE.Group();

    // Tronc
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.95, 2.8, 64, 1, true), glass);
    trunk.position.y = -0.9;
    tree.add(trunk);

    // Branches : tubes métalliques jusqu'à des nœuds en verre
    const branches: [number, number, number][] = [
      [-2.4, 2.2, 0.4],
      [2.2, 2.6, -0.5],
      [-1.2, 3.1, -1.3],
      [1.4, 3.0, 1.1],
      [-3.0, 0.9, -0.2],
      [3.1, 1.0, 0.3],
    ];
    branches.forEach(([x, y, z], i) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.6, 0),
        new THREE.Vector3(x * 0.45, y * 0.6, z * 0.4),
        new THREE.Vector3(x, y, z),
      ]);
      tree.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.12, 16, false), metal));
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.42 + (i % 2) * 0.12, 48, 48), i % 2 ? glassOrange : glass);
      node.position.set(x, y, z);
      tree.add(node);
    });

    // Couronne : grappes de sphères de verre
    const crown: [number, number, number, number][] = [
      [0, 2.6, 0, 1.3],
      [-0.9, 1.9, 0.4, 0.8],
      [0.9, 2.0, -0.3, 0.9],
    ];
    crown.forEach(([x, y, z, r]) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 64), glass);
      s.position.set(x, y, z);
      tree.add(s);
    });

    scene.add(tree);
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(4, 6, 6);
    scene.add(key);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = this.host.nativeElement;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    this.resizeObserver = new ResizeObserver(resize);
    this.resizeObserver.observe(this.host.nativeElement);

    this.zone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.onPointer, { passive: true });
      const clock = new THREE.Clock();
      const loop = () => {
        const t = clock.getElapsedTime();
        tree.rotation.y += ((reduce ? 0 : this.target.x) + (reduce ? 0 : Math.sin(t * 0.25) * 0.25) - tree.rotation.y) * 0.05;
        tree.rotation.x += (this.target.y * 0.4 - tree.rotation.x) * 0.05;
        tree.position.y = reduce ? 0 : Math.sin(t * 0.8) * 0.12;
        renderer.render(scene, camera);
        this.frame = requestAnimationFrame(loop);
      };
      loop();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('pointermove', this.onPointer);
    this.resizeObserver?.disconnect();
    this.renderer?.dispose();
  }
}
