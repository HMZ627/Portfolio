import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CONTINENT_OUTLINES } from '../data/continents';

function latLonToVector3(lon, lat, radius) {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lon * Math.PI) / 180;
  const x = radius * Math.cos(phi) * Math.sin(lambda);
  const y = radius * Math.sin(phi);
  const z = radius * Math.cos(phi) * Math.cos(lambda);
  return new THREE.Vector3(x, y, z);
}

export default function GlobeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    const radius = 2.05;

    // 1. Subtle translucent core sphere
    const sphereGeo = new THREE.SphereGeometry(radius * 0.992, 48, 48);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x091a3e,
      transparent: true,
      opacity: 0.48,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // 2. Wireframe graticule grid
    const wireGeo = new THREE.SphereGeometry(radius, 28, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Outlined continents
    const continentMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.92,
    });

    CONTINENT_OUTLINES.forEach((ring) => {
      const points = ring.map(([lon, lat]) => latLonToVector3(lon, lat, radius * 1.006));
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(lineGeo, continentMat);
      globeGroup.add(line);
    });

    // Slight axial tilt
    globeGroup.rotation.z = 0.2;
    globeGroup.rotation.x = 0.22;
    scene.add(globeGroup);

    let animId;
    const animate = () => {
      globeGroup.rotation.y += 0.0014; // Slow smooth rotation
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      continentMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="globe-bg-canvas" aria-hidden="true" />;
}
