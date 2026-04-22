import React, { useRef, useEffect } from "react";
import * as THREE from "three";

export default function DogRunScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xa0d8f0);

    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    mountRef.current.appendChild(renderer.domElement);

    // Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 7.5);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // Simple Dog (group of cubes)
    const dog = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(4, 2, 2),
      new THREE.MeshStandardMaterial({ color: 0x8b4513 })
    );
    dog.add(body);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.8, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x8b4513 })
    );
    head.position.set(2.5, 0.8, 0);
    dog.add(head);

    const legs = [];
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 1, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x654321 })
      );
      leg.position.set(i < 2 ? -0.7 : 0.7, -0.8, i % 2 === 0 ? -0.4 : 0.4);
      dog.add(leg);
      legs.push(leg);
    }

    scene.add(dog);

    camera.position.set(2, 2, 4);
    camera.lookAt(0, 0, 0);

    let clock = new THREE.Clock();
    let animFrameId;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Move dog forward
      dog.position.x = (time * 1) % 10 - 5;

      // Leg animation (running effect)
      legs.forEach((leg, index) => {
        leg.rotation.x = Math.sin(time * 10 + index) * 0.5;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      renderer.dispose();
      const mount = mountRef.current;
      if (mount && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
