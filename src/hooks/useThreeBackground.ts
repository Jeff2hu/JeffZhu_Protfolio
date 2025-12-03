import { useEffect, useState } from "react";
import * as THREE from "three";

export const useThreeBackground = (
  mountRef: React.RefObject<HTMLDivElement | null>
) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!mountRef) return;

    // 1. 場景初始化
    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(0x050510); // 深空藍黑
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(0x050510, 0.04);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 40);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const currentMount = mountRef.current;
    if (currentMount) {
      currentMount.appendChild(renderer.domElement);
    }

    // 2. 背景動態隧道 (粒子流)
    const particlesCount = 600;
    const geometry = new THREE.BoxGeometry(0.1, 0.1, 6); // 更長的線條，增加速度感
    const material = new THREE.MeshBasicMaterial({
      color: 0x00ffff, // 純青色
      transparent: true,
      opacity: 0.4,
    });
    const particlesMesh = new THREE.InstancedMesh(
      geometry,
      material,
      particlesCount
    );

    const dummy = new THREE.Object3D();

    for (let i = 0; i < particlesCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 15 + Math.random() * 35; // 避開中間區域
      const z = (Math.random() - 0.5) * 100;

      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, z);

      dummy.rotation.set(0, 0, Math.random() * Math.PI);
      dummy.updateMatrix();
      particlesMesh.setMatrixAt(i, dummy.matrix);
    }
    scene.add(particlesMesh);

    // 3. 高速網格地面/天花板
    const gridHelperBottom = new THREE.GridHelper(200, 50, 0x0088ff, 0x001133);
    gridHelperBottom.position.y = -15;
    scene.add(gridHelperBottom);

    const gridHelperTop = new THREE.GridHelper(200, 50, 0x0088ff, 0x001133);
    gridHelperTop.position.y = 15;
    scene.add(gridHelperTop);

    // 5. 燈光 (僅保留環境光，因為主體已改為 CSS)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // 場景初始化完成後，移除載入狀態
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // 7. 渲染循環
    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      // 網格高速移動 (製造速度感)
      const gridSpeed = 15;
      gridHelperBottom.position.z = (time * gridSpeed) % 20;
      gridHelperTop.position.z = (time * gridSpeed) % 20;

      // 粒子流動
      particlesMesh.rotation.z += 0.002;
      particlesMesh.position.z += 0.5;
      if (particlesMesh.position.z > 20) particlesMesh.position.z = -20;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return { isLoading };
};
