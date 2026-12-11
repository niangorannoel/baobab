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
    camera.position.set(0, 0.2, 10.5);


    const tree = new THREE.Group();

    // Grappe de bulles en verre bleu (esthétique « cluster » de la référence)
    const blue = new THREE.MeshPhysicalMaterial({ color: 0x7fc4ea, roughness: 0.12, transmission: 0.85, thickness: 1.6, ior: 1.42, transparent: true, opacity: 0.95 });
    const deep = new THREE.MeshPhysicalMaterial({ color: 0x2f8fd6, roughness: 0.25, transmission: 0.5, thickness: 1.2, ior: 1.35, transparent: true, opacity: 0.9 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd9e2ea, metalness: 1, roughness: 0.14 });
    const bubbles: [number, number, number, number][] = [
      [0, 0, 0, 1.25], [-1.1, 0.5, 0.3, 0.9], [1.0, 0.7, -0.2, 0.95], [0.2, -1.0, 0.4, 0.85],
      [-0.9, -0.8, -0.3, 0.7], [1.3, -0.5, 0.5, 0.65], [0.4, 1.4, -0.4, 0.6], [-0.2, 0.6, 1.0, 0.55],
    ];
    bubbles.forEach(([x, y, z, r], i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 64), i % 3 === 1 ? deep : blue);
      m.position.set(x, y, z);
      tree.add(m);
    });

    // Deux pinces chromées qui sortent du cluster
    const clamp = (points: THREE.Vector3[]) => {
      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.09, 16, false), chrome);
    };
    tree.add(clamp([new THREE.Vector3(-3.4, 2.4, 0.2), new THREE.Vector3(-2.2, 1.6, 0.2), new THREE.Vector3(-1.0, 0.7, 0.2)]));
    tree.add(clamp([new THREE.Vector3(3.6, -0.2, 0.2), new THREE.Vector3(2.4, -0.1, 0.2), new THREE.Vector3(1.1, 0.1, 0.2)]));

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
