/* 
   Advocate Portfolio - UNIQUE 3D Refractive Glass Scene
   Featuring Abstract Gavel & Scales of Justice
   Responsive for all screen sizes.
*/

let scene, camera, renderer, crystalGroup;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

function initThree() {
    // 1. Setup Scene
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 200;

    // 2. Setup Renderer
    const canvas = document.getElementById('three-canvas');
    renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ReinhardToneMapping;

    // 3. Crystal Group
    crystalGroup = new THREE.Group();
    scene.add(crystalGroup);

    // 4. Create Material (Crystal/Glass)
    const updateCrystals = () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const crystalColor = isDark ? 0xE6C27A : 0xC5A059;
        
        crystalMaterial.color.set(crystalColor);
        crystalMaterial.emissive.set(crystalColor);
        crystalMaterial.emissiveIntensity = isDark ? 0.3 : 0.1;
    };

    const crystalMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xC5A059,
        metalness: 0,
        roughness: 0.05,
        transmission: 1, // Glass transparency
        thickness: 5, // Refraction depth
        ior: 1.5,
        reflectivity: 0.5,
        iridescence: 0.3,
        iridescenceIOR: 1.3,
        sheen: 1,
        sheenColor: 0xffffff,
        transparent: true,
        opacity: 0.8
    });

    // 5. Create Abstract Gavel
    const gavelGroup = new THREE.Group();
    const handleGeo = new THREE.CylinderGeometry(2, 2, 60, 32);
    const headGeo = new THREE.CylinderGeometry(15, 15, 40, 32);
    headGeo.rotateZ(Math.PI / 2);
    
    const handle = new THREE.Mesh(handleGeo, crystalMaterial);
    const head = new THREE.Mesh(headGeo, crystalMaterial);
    head.position.y = 30;
    
    gavelGroup.add(handle);
    gavelGroup.add(head);
    gavelGroup.position.set(-60, 20, 0);
    gavelGroup.rotation.z = -Math.PI / 4;
    crystalGroup.add(gavelGroup);

    // 6. Create Abstract Scales
    const scalesGroup = new THREE.Group();
    const beamGeo = new THREE.CylinderGeometry(1, 1, 80, 8);
    beamGeo.rotateZ(Math.PI / 2);
    const beam = new THREE.Mesh(beamGeo, crystalMaterial);
    
    const bowlGeo = new THREE.SphereGeometry(15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    bowlGeo.rotateX(Math.PI);
    const bowlL = new THREE.Mesh(bowlGeo, crystalMaterial);
    const bowlR = new THREE.Mesh(bowlGeo, crystalMaterial);
    
    bowlL.position.set(-40, -10, 0);
    bowlR.position.set(40, -10, 0);
    
    scalesGroup.add(beam);
    scalesGroup.add(bowlL);
    scalesGroup.add(bowlR);
    scalesGroup.position.set(70, -30, -50);
    crystalGroup.add(scalesGroup);

    // 7. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1);
    pointLight1.position.set(100, 100, 100);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xC5A059, 1);
    pointLight2.position.set(-100, -100, 50);
    scene.add(pointLight2);

    // 8. Events
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - windowHalfX) * 0.02;
        mouseY = (e.clientY - windowHalfY) * 0.02;
    });

    window.addEventListener('resize', onWindowResize);
    
    // Theme Update Listener
    const observer = new MutationObserver(updateCrystals);
    observer.observe(document.documentElement, { attributes: true });
    updateCrystals();

    // Responsive Scaling Initial
    scaleForMobile();

    animate();
}

function scaleForMobile() {
    if (window.innerWidth < 768) {
        crystalGroup.scale.set(0.5, 0.5, 0.5);
        crystalGroup.position.x = 0;
    } else {
        crystalGroup.scale.set(1, 1, 1);
    }
}

function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    scaleForMobile();
}

function animate() {
    requestAnimationFrame(animate);
    
    // Floating Animation
    const time = Date.now() * 0.001;
    crystalGroup.children[0].position.y = 20 + Math.sin(time * 0.5) * 5;
    crystalGroup.children[1].position.y = -30 + Math.cos(time * 0.5) * 5;
    
    crystalGroup.children[0].rotation.y += 0.005;
    crystalGroup.children[1].rotation.y -= 0.003;
    
    // Mouse Smooth tilt
    crystalGroup.rotation.y += (mouseX - crystalGroup.rotation.y) * 0.05;
    crystalGroup.rotation.x += (-mouseY - crystalGroup.rotation.x) * 0.05;

    renderer.render(scene, camera);
}

// Start
initThree();
