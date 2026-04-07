import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

function Viewer({ model }) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!model) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(500, 500);

    mountRef.current.innerHTML = "";
    mountRef.current.appendChild(renderer.domElement);

    // 💡 Lights
    scene.add(new THREE.AmbientLight(0xffffff, 2));

    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(5, 5, 5);
    scene.add(light);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const loader = new GLTFLoader();

    loader.load(`http://127.0.0.1:8000/${model}`, (gltf) => {
      const obj = gltf.scene;

      // 🔥 Center model
      const box = new THREE.Box3().setFromObject(obj);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      obj.position.sub(center);

      // 🔥 Scale model
      const scale = 2 / Math.max(size.x, size.y, size.z);
      obj.scale.set(scale, scale, scale);

      // 🔥 ONLY upright fix (not front guess)
      obj.rotation.x = -Math.PI / 2;

      scene.add(obj);

      // 🔥 AUTO CAMERA POSITION (KEY FIX)
      const maxDim = Math.max(size.x, size.y, size.z);

      camera.position.set(0, maxDim * 0.5, maxDim * 2);
      camera.lookAt(0, 0, 0);

      controls.target.set(0, 0, 0);
      controls.update();
    });

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => renderer.dispose();
  }, [model]);

  return <div ref={mountRef}></div>;
}

export default Viewer;