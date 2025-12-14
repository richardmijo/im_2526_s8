import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Configuración de la Escena (La Trinidad 1/3)
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000); // Espacio negro

// 2. Cámara (La Trinidad 2/3)
const container = document.querySelector('#scene-container');
const camera = new THREE.PerspectiveCamera(
    75, // FOV
    container.clientWidth / container.clientHeight, // Aspect Ratio
    0.1, // Near
    1000 // Far
);
camera.position.z = 15;
camera.position.y = 5;

// 3. Renderer (La Trinidad 3/3)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Controles (Orbit para que jueguen)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// --- LUCES ---
// 1. Luz Ambiental (Relleno base par que nada sea 100% negro)
const ambientLight = new THREE.AmbientLight(0x404040, 2); // Color gris suave, intensidad 2
scene.add(ambientLight);

// 2. Luz Hemisférica (Simula luz de cielo/suelo - da volumen)
const hemiLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
scene.add(hemiLight);

// 3. Luz Puntual (El Sol) - La más fuerte
const pointLight = new THREE.PointLight(0xFFFFFF, 3, 300); // Intensidad 3, distancia 300
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

// --- AYUDAS VISUALES (ACADÉMICO) ---
// Grid para entender el plano XZ
const gridHelper = new THREE.GridHelper(50, 50, 0x444444, 0x222222);
scene.add(gridHelper);

// Ejes: X (Rojo), Y (Verde), Z (Azul)
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);


// --- OBJETOS ---

// EL SOL (Mesh = Geometría + Material)
// Usamos MeshBasicMaterial para que brille por sí mismo (no necesita luz)
const sunGeometry = new THREE.SphereGeometry(2, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xFFDD00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Glow del sol (Truco visual simple: esfera más grande translúcida)
const sunGlowGeom = new THREE.SphereGeometry(2.2, 32, 32);
const sunGlowMat = new THREE.MeshBasicMaterial({
    color: 0xFFDD00,
    transparent: true,
    opacity: 0.3,
    side: THREE.BackSide
});
const sunGlow = new THREE.Mesh(sunGlowGeom, sunGlowMat);
scene.add(sunGlow);

// LA TIERRA
// Pivot para orbitar independientemente de la rotación del sol
const earthPivot = new THREE.Object3D();
sun.add(earthPivot);

const earthGeometry = new THREE.SphereGeometry(1, 32, 32);
const earthMaterial = new THREE.MeshStandardMaterial({
    color: 0x2233FF, // Azul Tierra
    roughness: 0.5,
    metalness: 0.1,
    flatShading: false
});
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
earth.position.x = 10; // Alejar un poco más para claridad
earthPivot.add(earth);

// Atmósfera Tierra (Wireframe para efecto "Tech")
const earthAtmoGeom = new THREE.SphereGeometry(1.2, 16, 16);
const earthAtmoMat = new THREE.MeshBasicMaterial({ color: 0x4444FF, wireframe: true, transparent: true, opacity: 0.3 });
const earthAtmo = new THREE.Mesh(earthAtmoGeom, earthAtmoMat);
earth.add(earthAtmo);


// LA LUNA
const moonGeometry = new THREE.SphereGeometry(0.3, 32, 32);
const moonMaterial = new THREE.MeshStandardMaterial({ color: 0xDDDDDD });
const moon = new THREE.Mesh(moonGeometry, moonMaterial);
moon.position.x = 2.5;
earth.add(moon);

// Estrellas de fondo (Más brillantes y numerosas)
const starGeometry = new THREE.BufferGeometry();
const starCount = 1000;
const statPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) {
    statPos[i] = (Math.random() - 0.5) * 200; // Esparcir más
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(statPos, 3));
const starMaterial = new THREE.PointsMaterial({
    color: 0xFFFFFF,
    size: 0.2,
    transparent: true,
    opacity: 0.8
});
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);


// --- LOOP DE ANIMACIÓN ---
function animate() {
    requestAnimationFrame(animate);

    // Rotaciones
    sun.rotation.y += 0.002;
    earth.rotation.y += 0.01;
    earthAtmo.rotation.y -= 0.005; // Nubes rotan distinto

    // Traslaciones (Órbitas)
    earthPivot.rotation.y += 0.005; // Velocidad de órbita

    controls.update();
    renderer.render(scene, camera);
}

// Manejo de Resize y Fullscreen exit
window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

animate();
