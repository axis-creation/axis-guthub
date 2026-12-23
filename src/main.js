import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const galleryContent = {
  homes: {
    title: "Տան ինտերիեր",
    category: "ԲՆԱԿԵԼԻ ՏԱՐԱԾՔ",
    assetPath: "./assets/residential",
    images: [
      { src: "home-01.jpg", alt: "Բնակելի ինտերիերի հյուրասենյակ՝ բնական երանգներով" },
      { src: "home-02.jpg", alt: "Հյուրասենյակի և ճաշասենյակի համադրված տարածք" },
      { src: "home-03.jpg", alt: "Ճաշասեղանի և լուսավորության մանրամասներ" },
      { src: "home-04.jpg", alt: "Հյուրասենյակի հեռուստացույցի գոտի" },
      { src: "home-05.jpg", alt: "Խոհանոցի և նախաճաշի գոտու լուծում" },
      { src: "home-06.jpg", alt: "Ննջասենյակի և հանգստի հատվածի լուծում" },
      { src: "home-07.jpg", alt: "Ննջասենյակի ինտերիեր՝ փայտե մակերեսներով" },
      { src: "home-08.jpg", alt: "Տարածքի փայտե բաժանարար և լուսավորություն" },
      { src: "home-09.jpg", alt: "Խոհանոցի ընդհանուր տեսք" },
      { src: "home-10.jpg", alt: "Խոհանոցի և ճաշասենյակի միացյալ հատված" },
      { src: "home-11.jpg", alt: "Հյուրասենյակի հանգստի գոտի" },
      { src: "home-12.jpg", alt: "Ճաշասենյակի կահավորանքի մանրամասներ" },
      { src: "home-13.jpg", alt: "Ներքին տարածքի անցումային գոտի" },
      { src: "home-14.jpg", alt: "Հյուրասենյակի պատի և կահույքի լուծում" },
      { src: "home-15.jpg", alt: "Բնակելի տարածքի ինտերիեր՝ փայտե շեշտադրումներով" },
      { src: "home-16.jpg", alt: "Լոգարանի ինտերիերի մանրամասներ" },
      { src: "home-17.jpg", alt: "Լոգարանի և ցնցուղի գոտի" },
      { src: "home-18.jpg", alt: "Լոգարանի ընդհանուր տեսք" },
      { src: "home-19.jpg", alt: "Լոգարանի ցնցուղի հատված" },
      { src: "home-20.jpg", alt: "Խոհանոցի աշխատանքային մակերեսներ" },
      { src: "home-21.jpg", alt: "Բնակելի տարածքի լրացուցիչ ինտերիերային տեսք" },
    ],
  },
  booths: {
    title: "Ցուցահանդեսային տաղավար",
    category: "ՑՈՒՑԱՀԱՆԴԵՍԱՅԻՆ ՏԱՐԱԾՔ",
    assetPath: "./assets/booths",
    images: [
      { src: "expo-01.jpg", alt: "Տաղավարի ճակատային դիտանկյուն և բրենդային գրություն" },
      { src: "expo-02.jpg", alt: "Տաղավարի ընդհանուր տարածական տեսք" },
      { src: "expo-03.jpg", alt: "Հանդիպումների հատվածի մոտիկ դիտանկյուն" },
      { src: "expo-04.jpg", alt: "Տաղավարի ցուցադրական պատի և նստատեղերի տեսք" },
      { src: "expo-05.jpg", alt: "Տաղավարի մոդելի և ներկայացման գոտի" },
      { src: "expo-06.jpg", alt: "Տաղավարի ամբողջական ընդհանուր դիտանկյուն" },
    ],
  },
  exterior: {
    title: "Առանձնատան արտաքին տարածք",
    category: "ԱՐՏԱՔԻՆ ՃԱՐՏԱՐԱՊԵՏՈՒԹՅՈՒՆ",
    assetPath: "./assets/ex/exterior",
    cover: { src: "01.jpg", alt: "Առանձնատան ընդհանուր արտաքին տեսք և բակ" },
    images: [
      { src: "02.jpg", alt: "Առանձնատան ճակատը՝ բակի կողմից" },
      { src: "03.jpg", alt: "Արտաքին տարածքի և ապակեպատ ճակատի մանրամասներ" },
      { src: "04.jpg", alt: "Բացօթյա հանգստի գոտի՝ տան հարակից հատվածում" },
      { src: "05.jpg", alt: "Տան մուտքային հատվածը և կայանատեղին" },
      { src: "06.jpg", alt: "Ժամանակակից ճարտարապետական ծավալներ՝ բաց լանդշաֆտում" },
      { src: "07.jpg", alt: "Բակի ծածկված նստատեղերի հատված" },
      { src: "08.jpg", alt: "Ջրային գոտին և ճակատի մոտիկ դիտանկյունը" },
      { src: "09.jpg", alt: "Առանձնատան ճակատը՝ Արարատի տեսարանով" },
    ],
  },
  interior: {
    title: "Աշխատանքային տարածքի ինտերիեր",
    category: "ՆԵՐՔԻՆ ՃԱՐՏԱՐԱՊԵՏՈՒԹՅՈՒՆ",
    assetPath: "./assets/ex/interior",
    cover: { src: "01.jpg", alt: "Գրասենյակի մուտքային և սպասասրահի հատված" },
    images: [
      { src: "02.jpg", alt: "Հանդիպումների գոտին և աշխատանքային տարածքի ինտերիերը" },
      { src: "03.jpg", alt: "Ապակեպատ բաժանարարներով աշխատասենյակ" },
      { src: "04.jpg", alt: "Հանդիպումների սեղանը և ներքին հարդարումը" },
      { src: "05.jpg", alt: "Պատուհանի մոտ կազմակերպված հանգստի հատված" },
      { src: "06.jpg", alt: "Փայտե մակերեսների և ապակեպատ միջնապատերի համադրություն" },
      { src: "07.jpg", alt: "Բաց աշխատանքային և քննարկումների սենյակ" },
      { src: "08.jpg", alt: "Աշխատանքային սեղանների շարքը և լուսավորությունը" },
      { src: "09.jpg", alt: "Պատուհանի մոտ հանգստի և նստատեղերի հատված" },
    ],
  },
};

const header = document.querySelector("#site-header");
const hero = document.querySelector(".hero");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const navigationScrim = document.querySelector(".navigation-scrim");
const galleryDialog = document.querySelector("#gallery-dialog");
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryCategory = document.querySelector("#gallery-category");
const galleryTitle = document.querySelector("#gallery-title");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const reducedMotion = reducedMotionPreference.matches;
const panoramaViewer = document.querySelector("[data-panorama-viewer]");
const panoramaCanvas = panoramaViewer.querySelector("[data-panorama-canvas]");
const panoramaImage = panoramaViewer.querySelector(".panorama-viewer__image");
const panoramaFallback = panoramaViewer.querySelector("[data-panorama-fallback]");
const panoramaZoomControl = document.querySelector("[data-panorama-zoom]");
const panoramaZoomOutput = document.querySelector("#panorama-zoom-value");
const panoramaResetButton = document.querySelector("[data-panorama-reset]");
const panoramaStatus = document.querySelector("#panorama-status");
let activeGallery = null;
let activeImageIndex = 0;
let lastGalleryTrigger = null;

document.querySelectorAll("[data-fallback-src]").forEach((image) => {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = image.dataset.fallbackSrc;
  });
});

const closeNavigation = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Բացել նավիգացիան");
  navigationScrim.hidden = true;
  document.body.classList.remove("navigation-open");
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Բացել նավիգացիան" : "Փակել նավիգացիան");
  navigationScrim.hidden = isOpen;
  document.body.classList.toggle("navigation-open", !isOpen);
});

navigationScrim.addEventListener("click", closeNavigation);
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

let panoramaYaw = 0;
let panoramaPitch = 0;
let panoramaZoom = Number(panoramaZoomControl.value);
let activePanoramaPointer = null;
let panoramaPointerStartX = 0;
let panoramaPointerStartY = 0;
let panoramaStartYaw = 0;
let panoramaStartPitch = 0;
let pendingPanoramaYaw = 0;
let pendingPanoramaPitch = 0;
let panoramaFrame = 0;
let panoramaGl = null;
let panoramaProgram = null;
let panoramaUniforms = null;
let panoramaRendererReady = false;

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
const panoramaPitchLimit = Math.PI / 2 - 0.04;
const panoramaFieldOfView = 75;

const updateFallbackPanorama = () => {
  const imageWidth = panoramaImage.offsetWidth * panoramaZoom;
  const imageHeight = panoramaImage.offsetHeight * panoramaZoom;
  const maxX = Math.max(0, (imageWidth - panoramaViewer.clientWidth) / 2);
  const maxY = Math.max(0, (imageHeight - panoramaViewer.clientHeight) / 2);
  const wrappedYaw = ((panoramaYaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  const x = clamp((-wrappedYaw / (Math.PI * 2)) * imageWidth, -maxX, maxX);
  const y = clamp((panoramaPitch / Math.PI) * imageHeight, -maxY, maxY);
  panoramaImage.style.setProperty("--pan-x", `${x}px`);
  panoramaImage.style.setProperty("--pan-y", `${y}px`);
  panoramaImage.style.setProperty("--zoom", panoramaZoom);
};

const resizePanoramaCanvas = () => {
  if (!panoramaRendererReady) return;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(panoramaViewer.clientWidth * pixelRatio));
  const height = Math.max(1, Math.round(panoramaViewer.clientHeight * pixelRatio));
  if (panoramaCanvas.width === width && panoramaCanvas.height === height) return;
  panoramaCanvas.width = width;
  panoramaCanvas.height = height;
  panoramaGl.viewport(0, 0, width, height);
};

const renderPanorama = () => {
  if (!panoramaRendererReady) {
    updateFallbackPanorama();
    return;
  }
  resizePanoramaCanvas();
  panoramaGl.useProgram(panoramaProgram);
  panoramaGl.uniform2f(panoramaUniforms.resolution, panoramaCanvas.width, panoramaCanvas.height);
  panoramaGl.uniform1f(panoramaUniforms.yaw, panoramaYaw);
  panoramaGl.uniform1f(panoramaUniforms.pitch, panoramaPitch);
  panoramaGl.uniform1f(panoramaUniforms.fieldOfView, panoramaFieldOfView / panoramaZoom);
  panoramaGl.drawArrays(panoramaGl.TRIANGLES, 0, 6);
};

const initializePanoramaRenderer = () => {
  const gl = panoramaCanvas.getContext("webgl", { alpha: false, antialias: true });
  if (!gl || panoramaImage.naturalWidth > gl.getParameter(gl.MAX_TEXTURE_SIZE)) return false;

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to allocate a panorama shader.");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) || "Panorama shader compilation failed.";
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  };

  const vertexShader = compileShader(gl.VERTEX_SHADER, `
    attribute vec2 a_position;
    varying vec2 v_view;
    void main() {
      v_view = a_position;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, `
    precision highp float;
    varying vec2 v_view;
    uniform sampler2D u_panorama;
    uniform vec2 u_resolution;
    uniform float u_yaw;
    uniform float u_pitch;
    uniform float u_field_of_view;
    const float PI = 3.14159265358979323846;
    void main() {
      vec2 screen = v_view;
      screen.x *= u_resolution.x / u_resolution.y;
      float focal = 1.0 / tan(radians(u_field_of_view) * 0.5);
      vec3 ray = normalize(vec3(screen.x, screen.y, focal));
      float cp = cos(u_pitch);
      float sp = sin(u_pitch);
      ray = vec3(ray.x, ray.y * cp - ray.z * sp, ray.y * sp + ray.z * cp);
      float cy = cos(u_yaw);
      float sy = sin(u_yaw);
      ray = vec3(ray.x * cy + ray.z * sy, ray.y, -ray.x * sy + ray.z * cy);
      float longitude = atan(ray.x, ray.z) / (2.0 * PI) + 0.5;
      float latitude = asin(clamp(ray.y, -1.0, 1.0)) / PI + 0.5;
      gl_FragColor = texture2D(u_panorama, vec2(fract(longitude), clamp(latitude, 0.0, 1.0)));
    }
  `);
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to allocate the panorama program.");
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "Panorama program linking failed.");
  }

  const position = gl.getAttribLocation(program, "a_position");
  const uniforms = {
    resolution: gl.getUniformLocation(program, "u_resolution"),
    yaw: gl.getUniformLocation(program, "u_yaw"),
    pitch: gl.getUniformLocation(program, "u_pitch"),
    fieldOfView: gl.getUniformLocation(program, "u_field_of_view"),
  };
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (position < 0 || !buffer || !texture || Object.values(uniforms).some((uniform) => !uniform)) {
    throw new Error("Panorama renderer resources could not be initialized.");
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, panoramaImage);
  gl.uniform1i(gl.getUniformLocation(program, "u_panorama"), 0);

  panoramaGl = gl;
  panoramaProgram = program;
  panoramaUniforms = uniforms;
  panoramaRendererReady = true;
  panoramaViewer.dataset.renderer = "webgl";
  return true;
};

const setPanoramaView = (yaw = panoramaYaw, pitch = panoramaPitch, zoom = panoramaZoom) => {
  panoramaZoom = Math.max(
    Number(panoramaZoomControl.min),
    Math.min(zoom, Number(panoramaZoomControl.max)),
  );
  panoramaYaw = ((yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  panoramaPitch = clamp(pitch, -panoramaPitchLimit, panoramaPitchLimit);
  renderPanorama();
  panoramaZoomControl.value = panoramaZoom.toFixed(1);
  panoramaZoomControl.setAttribute("aria-valuetext", `Մոտեցում՝ ${panoramaZoom.toFixed(1)}×`);
  panoramaZoomOutput.textContent = `${panoramaZoom.toFixed(1).replace(/\.0$/, "")}×`;
};

const showPanoramaFallback = () => {
  panoramaViewer.dataset.imageState = "error";
  panoramaViewer.dataset.renderer = "image";
  panoramaImage.hidden = true;
  panoramaFallback.hidden = false;
  panoramaZoomControl.disabled = true;
  panoramaStatus.textContent = "Տեղական համայնապատկերը չբեռնվեց։";
};

const handlePanoramaImageLoad = () => {
  delete panoramaViewer.dataset.imageState;
  panoramaFallback.hidden = true;
  panoramaStatus.textContent = "";
  try {
    initializePanoramaRenderer();
  } catch (error) {
    panoramaViewer.dataset.renderer = "image";
    console.error("Panorama WebGL setup failed; using the local image fallback.", error);
  }
  setPanoramaView();
};

panoramaImage.addEventListener("load", handlePanoramaImageLoad);
panoramaImage.addEventListener("error", showPanoramaFallback);
if (panoramaImage.complete) {
  if (panoramaImage.naturalWidth) handlePanoramaImageLoad();
  else showPanoramaFallback();
}

panoramaZoomControl.addEventListener("input", () => {
  setPanoramaView(panoramaYaw, panoramaPitch, Number(panoramaZoomControl.value));
});

panoramaResetButton.addEventListener("click", () => {
  setPanoramaView(0, 0, 1);
  panoramaStatus.textContent = "Տեսքը վերականգնված է։";
  panoramaViewer.focus({ preventScroll: true });
});

panoramaViewer.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
  activePanoramaPointer = event.pointerId;
  panoramaPointerStartX = event.clientX;
  panoramaPointerStartY = event.clientY;
  panoramaStartYaw = panoramaYaw;
  panoramaStartPitch = panoramaPitch;
  panoramaViewer.classList.add("is-dragging");
  panoramaViewer.setPointerCapture(event.pointerId);
  panoramaViewer.focus({ preventScroll: true });
});

panoramaViewer.addEventListener("pointermove", (event) => {
  if (event.pointerId !== activePanoramaPointer) return;
  pendingPanoramaYaw = panoramaStartYaw - ((event.clientX - panoramaPointerStartX) / panoramaViewer.clientWidth) * Math.PI * 2;
  pendingPanoramaPitch = panoramaStartPitch + ((event.clientY - panoramaPointerStartY) / panoramaViewer.clientHeight) * Math.PI;
  if (panoramaFrame) return;
  panoramaFrame = window.requestAnimationFrame(() => {
    panoramaFrame = 0;
    setPanoramaView(pendingPanoramaYaw, pendingPanoramaPitch);
  });
});

const finishPanoramaPointer = (event) => {
  if (event.pointerId !== activePanoramaPointer) return;
  activePanoramaPointer = null;
  panoramaViewer.classList.remove("is-dragging");
};

panoramaViewer.addEventListener("pointerup", finishPanoramaPointer);
panoramaViewer.addEventListener("pointercancel", finishPanoramaPointer);
panoramaViewer.addEventListener("lostpointercapture", finishPanoramaPointer);

panoramaViewer.addEventListener("keydown", (event) => {
  const step = 0.08;
  let nextYaw = panoramaYaw;
  let nextPitch = panoramaPitch;
  if (event.key === "ArrowLeft") nextYaw -= step;
  else if (event.key === "ArrowRight") nextYaw += step;
  else if (event.key === "ArrowUp") nextPitch += step;
  else if (event.key === "ArrowDown") nextPitch -= step;
  else if (event.key === "Home") {
    setPanoramaView(0, 0, 1);
    panoramaStatus.textContent = "Տեսքը վերականգնված է։";
    event.preventDefault();
    return;
  } else if (event.key === "+" || event.key === "=") {
    setPanoramaView(panoramaYaw, panoramaPitch, panoramaZoom + 0.1);
    event.preventDefault();
    return;
  } else if (event.key === "-") {
    setPanoramaView(panoramaYaw, panoramaPitch, panoramaZoom - 0.1);
    event.preventDefault();
    return;
  } else return;

  event.preventDefault();
  setPanoramaView(nextYaw, nextPitch);
});

window.addEventListener("resize", () => {
  setPanoramaView();
}, { passive: true });

panoramaCanvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  panoramaRendererReady = false;
  panoramaViewer.dataset.renderer = "image";
  panoramaStatus.textContent = "Պահուստային տեղական ցուցադրումն ակտիվ է։";
  updateFallbackPanorama();
});

const comparisonControl = document.querySelector("#comparison-control");
const comparisonFrame = document.querySelector(".comparison__frame");
comparisonControl.addEventListener("input", () => {
  const split = Number(comparisonControl.value);
  comparisonFrame.style.setProperty("--split", `${split}%`);
  comparisonControl.setAttribute(
    "aria-valuetext",
    `Մինչև՝ ձախ պատկերը ${split} տոկոս, հետո՝ մնացած հատվածը։`,
  );
});

const robot = document.querySelector("#robot-companion");
const robotButton = robot.querySelector(".robot-companion__button");
const robotSpeech = document.querySelector("#robot-speech");
const robotMessages = [
  "Ի՞նչ է եղել",
  "Եթե հարցեր ունեք զանգահարեք 033322258",
  "Ուղղակի սեղմու՞մ եք",
  "Եղավ",
];
const robotCorners = ["bottom-right", "bottom-left", "top-left", "top-right"];
let nextRobotMessage = 0;
let currentRobotCorner = 0;
let flightDwellTimer = 0;
let robotFlightTween = null;
let robotSpeechTimer = 0;
let robotSpeechExpiresAt = 0;
let robotScrollFrame = 0;
let robotScrollStopTimer = 0;
let robotResizeFrame = 0;
let previousScrollY = window.scrollY;
let robotIsScrolling = false;
const blockedRobotSections = new Set();

const robotCanMove = () => (
  !document.hidden
  && !reducedMotionPreference.matches
  && robot.dataset.obstructing !== "true"
  && !document.body.classList.contains("navigation-open")
);

const getRobotBounds = (margin) => {
  const right = Math.max(margin, window.innerWidth - robot.offsetWidth - margin);
  const bottom = Math.max(margin, window.innerHeight - robot.offsetHeight - margin);
  const top = Math.min(
    Math.max(margin, header.getBoundingClientRect().bottom + margin),
    bottom,
  );

  return {
    left: margin,
    right,
    top,
    bottom,
  };
};

const getRobotCorners = () => {
  const bounds = getRobotBounds(16);
  return [
    { x: bounds.right, y: bounds.bottom },
    { x: bounds.left, y: bounds.bottom },
    { x: bounds.left, y: bounds.top },
    { x: bounds.right, y: bounds.top },
  ];
};

const setRobotStill = (phase) => {
  robot.dataset.motion = "still";
  robot.dataset.phase = phase;
};

const placeRobotAtCorner = (cornerIndex) => {
  const corner = getRobotCorners()[cornerIndex];
  currentRobotCorner = cornerIndex;
  robot.dataset.corner = robotCorners[cornerIndex];
  robot.style.left = `${corner.x}px`;
  robot.style.top = `${corner.y}px`;
  robot.style.right = "auto";
  robot.style.bottom = "auto";
  gsap.set(robot, { x: 0, y: 0 });
};

const settleFlightAtNearestCorner = () => {
  if (!robotFlightTween) return;

  const rect = robot.getBoundingClientRect();
  const currentPosition = { x: rect.left, y: rect.top };
  const corners = getRobotCorners();
  const nearestCorner = corners.reduce((nearest, corner, index) => {
    const distance = (corner.x - currentPosition.x) ** 2 + (corner.y - currentPosition.y) ** 2;
    return distance < nearest.distance ? { index, distance } : nearest;
  }, { index: currentRobotCorner, distance: Number.POSITIVE_INFINITY });

  robotFlightTween.kill();
  robotFlightTween = null;
  placeRobotAtCorner(nearestCorner.index);
};

const clearFlightDwell = () => {
  window.clearTimeout(flightDwellTimer);
  flightDwellTimer = 0;
};

const cubicBezierPoint = (start, controlOne, controlTwo, end, progress) => {
  const inverse = 1 - progress;
  const inverseSquared = inverse ** 2;
  const progressSquared = progress ** 2;

  return {
    x: (inverseSquared * inverse * start.x)
      + (3 * inverseSquared * progress * controlOne.x)
      + (3 * inverse * progressSquared * controlTwo.x)
      + (progressSquared * progress * end.x),
    y: (inverseSquared * inverse * start.y)
      + (3 * inverseSquared * progress * controlOne.y)
      + (3 * inverse * progressSquared * controlTwo.y)
      + (progressSquared * progress * end.y),
  };
};

const createCornerFlightPath = (start, target) => {
  const bounds = getRobotBounds(8);
  const deltaX = target.x - start.x;
  const deltaY = target.y - start.y;
  const distance = Math.max(1, Math.hypot(deltaX, deltaY));
  const directionX = deltaX / distance;
  const directionY = deltaY / distance;
  const perpendicularX = -directionY;
  const perpendicularY = directionX;
  const midpointX = (start.x + target.x) / 2;
  const midpointY = (start.y + target.y) / 2;
  const centerX = (bounds.left + bounds.right) / 2;
  const centerY = (bounds.top + bounds.bottom) / 2;
  const inwardArc = (perpendicularX * (centerX - midpointX))
    + (perpendicularY * (centerY - midpointY));
  const arcSide = Math.abs(inwardArc) < 1
    ? (Math.random() < 0.5 ? -1 : 1)
    : Math.sign(inwardArc);
  const arc = Math.min(46, Math.max(10, distance * 0.16))
    * (0.72 + Math.random() * 0.56)
    * arcSide;
  const wobble = (Math.random() - 0.5) * Math.min(28, Math.max(10, distance * 0.09));
  const overshoot = Math.min(12, Math.max(5, distance * 0.03));
  const at = (fraction, lateral = 0, forward = 0) => ({
    x: start.x + deltaX * fraction + perpendicularX * lateral + directionX * forward,
    y: start.y + deltaY * fraction + perpendicularY * lateral + directionY * forward,
  });
  const clamp = (point) => ({
    x: Math.max(bounds.left, Math.min(point.x, bounds.right)),
    y: Math.max(bounds.top, Math.min(point.y, bounds.bottom)),
  });

  return [
    start,
    clamp(at(0.2, arc * 0.8)),
    clamp(at(0.47, arc * 0.56 + wobble)),
    clamp(at(0.75, -arc * 0.18 + wobble * 0.35)),
    clamp(at(1, wobble * 0.12, overshoot)),
    target,
  ];
};

const getCornerFlightPoint = (points, progress) => {
  const segmentCount = points.length - 1;
  const scaledProgress = progress * segmentCount;
  const segmentIndex = Math.min(Math.floor(scaledProgress), segmentCount - 1);
  const segmentProgress = scaledProgress - segmentIndex;
  const previous = points[Math.max(0, segmentIndex - 1)];
  const start = points[segmentIndex];
  const end = points[segmentIndex + 1];
  const next = points[Math.min(points.length - 1, segmentIndex + 2)];
  const controlOne = {
    x: start.x + (end.x - previous.x) / 6,
    y: start.y + (end.y - previous.y) / 6,
  };
  const controlTwo = {
    x: end.x - (next.x - start.x) / 6,
    y: end.y - (next.y - start.y) / 6,
  };

  return cubicBezierPoint(start, controlOne, controlTwo, end, segmentProgress);
};

const pauseRobotMotion = (phase) => {
  clearFlightDwell();
  window.clearTimeout(robotScrollStopTimer);
  robotScrollStopTimer = 0;
  if (robotScrollFrame) window.cancelAnimationFrame(robotScrollFrame);
  robotScrollFrame = 0;
  robotIsScrolling = false;
  previousScrollY = window.scrollY;
  if (robotFlightTween) {
    settleFlightAtNearestCorner();
  } else {
    gsap.set(robot, { x: 0, y: 0 });
  }
  setRobotStill(phase);
};

const startCornerFlight = () => {
  flightDwellTimer = 0;
  if (!robotCanMove() || robotIsScrolling || robotFlightTween) return;

  const nextCorner = (currentRobotCorner + 1) % robotCorners.length;
  const target = getRobotCorners()[nextCorner];
  const startX = Number.parseFloat(robot.style.left);
  const startY = Number.parseFloat(robot.style.top);
  const start = { x: startX, y: startY };
  const path = createCornerFlightPath(start, target);
  const flightProgress = { value: 0 };

  robot.dataset.motion = "flight";
  robot.dataset.phase = "flight";
  robotFlightTween = gsap.to(flightProgress, {
    value: 1,
    duration: 1.8,
    ease: "sine.inOut",
    overwrite: true,
    onUpdate: () => {
      const position = getCornerFlightPoint(path, flightProgress.value);
      const bounds = getRobotBounds(8);
      const x = Math.max(bounds.left, Math.min(position.x, bounds.right));
      const y = Math.max(bounds.top, Math.min(position.y, bounds.bottom));
      gsap.set(robot, { x: x - startX, y: y - startY });
    },
    onComplete: () => {
      robotFlightTween = null;
      placeRobotAtCorner(nextCorner);
      if (robotCanMove()) {
        scheduleCornerFlight();
      } else {
        setRobotStill("paused");
      }
    },
  });
};

function scheduleCornerFlight() {
  clearFlightDwell();
  if (!robotCanMove() || robotIsScrolling || robotFlightTween) {
    const phase = reducedMotionPreference.matches ? "parked" : document.hidden ? "paused" : "blocked";
    setRobotStill(phase);
    return;
  }

  setRobotStill("dwell");
  flightDwellTimer = window.setTimeout(startCornerFlight, 10000);
}

const finishRobotScroll = () => {
  robotScrollStopTimer = 0;
  if (!robotIsScrolling) return;

  robotIsScrolling = false;
  if (robotFlightTween) settleFlightAtNearestCorner();
  setRobotStill("stopped");
  scheduleCornerFlight();
};

const updateRobotFromScroll = () => {
  robotScrollFrame = 0;
  const currentScrollY = window.scrollY;
  const scrollDelta = currentScrollY - previousScrollY;
  previousScrollY = currentScrollY;
  if (Math.abs(scrollDelta) < 1 || !robotCanMove()) return;

  if (!robotIsScrolling) {
    robotIsScrolling = true;
    clearFlightDwell();
    if (robotFlightTween) settleFlightAtNearestCorner();
  }

  robot.dataset.phase = "scroll";
  robot.dataset.motion = scrollDelta > 0 ? "down" : "up";
  window.clearTimeout(robotScrollStopTimer);
  robotScrollStopTimer = window.setTimeout(finishRobotScroll, 140);
};

window.addEventListener("scroll", () => {
  if (!robotScrollFrame) {
    robotScrollFrame = window.requestAnimationFrame(updateRobotFromScroll);
  }
}, { passive: true });

const positionRobotSpeech = () => {
  if (robotSpeech.hidden) return;

  const margin = 12;
  const headerBottom = header.getBoundingClientRect().bottom;
  const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
  const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
  const headerSafeTop = Math.max(margin, headerBottom + margin);
  const availableHeight = Math.max(1, viewportHeight - margin * 2);

  robotSpeech.style.visibility = "hidden";
  robotSpeech.style.left = "12px";
  robotSpeech.style.top = "12px";
  robotSpeech.style.maxHeight = `${availableHeight}px`;
  robotSpeech.style.overflowY = "auto";
  const bubble = robotSpeech.getBoundingClientRect();
  const robotRect = robot.getBoundingClientRect();
  const maxTop = Math.max(margin, viewportHeight - bubble.height - margin);
  const safeTop = Math.min(headerSafeTop, maxTop);
  const maxLeft = Math.max(margin, viewportWidth - bubble.width - margin);
  let left = robotRect.left + (robotRect.width - bubble.width) / 2;
  const aboveTop = robotRect.top - bubble.height - margin;
  const belowTop = robotRect.bottom + margin;
  let top = aboveTop;

  if (aboveTop < safeTop || aboveTop > maxTop) {
    if (belowTop <= maxTop) {
      top = belowTop;
    } else {
      top = robotRect.top + (robotRect.height - bubble.height) / 2;
      const rightLeft = robotRect.right + margin;
      const leftLeft = robotRect.left - bubble.width - margin;
      if (rightLeft <= maxLeft) {
        left = rightLeft;
      } else if (leftLeft >= margin) {
        left = leftLeft;
      }
    }
  }

  robotSpeech.style.left = `${Math.max(margin, Math.min(left, maxLeft))}px`;
  robotSpeech.style.top = `${Math.max(safeTop, Math.min(top, maxTop))}px`;
  robotSpeech.style.visibility = "";
};

const hideRobotSpeech = () => {
  window.clearTimeout(robotSpeechTimer);
  robotSpeechTimer = 0;
  robotSpeechExpiresAt = 0;
  robotSpeech.textContent = "";
  robotSpeech.hidden = true;
};

const scheduleRobotSpeechDismissal = () => {
  window.clearTimeout(robotSpeechTimer);
  robotSpeechTimer = 0;
  if (robotSpeech.hidden || !robotSpeechExpiresAt || document.hidden) return;

  const remaining = robotSpeechExpiresAt - Date.now();
  if (remaining <= 0) {
    hideRobotSpeech();
  } else {
    robotSpeechTimer = window.setTimeout(hideRobotSpeech, remaining);
  }
};

robotButton.addEventListener("click", () => {
  window.clearTimeout(robotSpeechTimer);
  robotSpeech.textContent = robotMessages[nextRobotMessage];
  robotSpeech.hidden = false;
  robotSpeechExpiresAt = Date.now() + 3000;
  nextRobotMessage = (nextRobotMessage + 1) % robotMessages.length;
  positionRobotSpeech();
  scheduleRobotSpeechDismissal();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.clearTimeout(robotSpeechTimer);
    robotSpeechTimer = 0;
    pauseRobotMotion("paused");
    return;
  }

  previousScrollY = window.scrollY;
  scheduleRobotSpeechDismissal();
  if (reducedMotionPreference.matches) {
    setRobotStill("parked");
  } else {
    scheduleCornerFlight();
  }
});

reducedMotionPreference.addEventListener("change", () => {
  if (reducedMotionPreference.matches) {
    pauseRobotMotion("parked");
  } else {
    scheduleCornerFlight();
  }
});

if ("IntersectionObserver" in window) {
  const robotVisibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        blockedRobotSections.add(entry.target);
      } else {
        blockedRobotSections.delete(entry.target);
      }
    });

    const blocked = blockedRobotSections.size > 0 || document.body.classList.contains("navigation-open");
    const wasBlocked = robot.dataset.obstructing === "true";
    robot.dataset.obstructing = String(blocked);
    if (blocked && !wasBlocked) {
      pauseRobotMotion("blocked");
    } else if (!blocked && wasBlocked) {
      scheduleCornerFlight();
    }
  }, { threshold: 0.05 });
  robotVisibilityObserver.observe(document.querySelector("#contact"));
  robotVisibilityObserver.observe(document.querySelector(".site-footer"));
}

const robotNavigationObserver = new MutationObserver(() => {
  const blocked = blockedRobotSections.size > 0 || document.body.classList.contains("navigation-open");
  const wasBlocked = robot.dataset.obstructing === "true";
  robot.dataset.obstructing = String(blocked);
  if (blocked && !wasBlocked) {
    pauseRobotMotion("blocked");
  } else if (!blocked && wasBlocked) {
    scheduleCornerFlight();
  }
});
robotNavigationObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });

window.addEventListener("resize", () => {
  if (robotResizeFrame) return;
  robotResizeFrame = window.requestAnimationFrame(() => {
    robotResizeFrame = 0;
    if (robotFlightTween) {
      settleFlightAtNearestCorner();
      scheduleCornerFlight();
    } else {
      placeRobotAtCorner(currentRobotCorner);
    }
    positionRobotSpeech();
  });
}, { passive: true });

placeRobotAtCorner(currentRobotCorner);
if (reducedMotionPreference.matches) {
  setRobotStill("parked");
} else if (!document.hidden) {
  scheduleCornerFlight();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
    });
  });
});

const showGalleryImage = () => {
  const image = activeGallery.images[activeImageIndex];
  galleryImage.src = `${activeGallery.assetPath}/${image.src}`;
  galleryImage.alt = image.alt;
  galleryCaption.textContent = image.alt;
  galleryCounter.textContent = `${String(activeImageIndex + 1).padStart(2, "0")} / ${String(activeGallery.images.length).padStart(2, "0")}`;
};

const renderShowcaseGallery = (galleryKey) => {
  const gallery = galleryContent[galleryKey];
  const container = document.querySelector(`[data-gallery-grid="${galleryKey}"]`);
  const trigger = document.createElement("button");
  trigger.className = "showcase-card";
  trigger.type = "button";
  trigger.dataset.openGallery = galleryKey;
  trigger.setAttribute("aria-label", `Բացել պատկերաշարը՝ ${gallery.images.length} պատկերով`);

  const imageElement = document.createElement("img");
  imageElement.src = `${gallery.assetPath}/${gallery.cover.src}`;
  imageElement.alt = gallery.cover.alt;
  imageElement.loading = "lazy";
  imageElement.decoding = "async";

  const imageIndex = document.createElement("span");
  imageIndex.className = "showcase-card__index";
  imageIndex.setAttribute("aria-hidden", "true");
  imageIndex.textContent = `ԲԱՑԵԼ ՊԱՏԿԵՐԱՇԱՐԸ · ${String(gallery.images.length).padStart(2, "0")}`;

  trigger.append(imageElement, imageIndex);
  container.append(trigger);
};

renderShowcaseGallery("exterior");
renderShowcaseGallery("interior");

const openGallery = (galleryKey, trigger) => {
  activeGallery = galleryContent[galleryKey];
  activeImageIndex = 0;
  lastGalleryTrigger = trigger;
  galleryCategory.textContent = activeGallery.category;
  galleryTitle.textContent = activeGallery.title;
  showGalleryImage();
  pointerWithinComparison = false;
  galleryDialog.showModal();
  syncViewerCursorMode();
  document.querySelector(".gallery-dialog__close").focus();
};

document.querySelectorAll("[data-open-gallery]").forEach((trigger) => {
  trigger.addEventListener("click", () => openGallery(trigger.dataset.openGallery, trigger));
});

document.querySelector(".gallery-control--previous").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex - 1 + activeGallery.images.length) % activeGallery.images.length;
  showGalleryImage();
});

document.querySelector(".gallery-control--next").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex + 1) % activeGallery.images.length;
  showGalleryImage();
});

document.querySelector(".gallery-dialog__close").addEventListener("click", () => galleryDialog.close());
galleryDialog.addEventListener("cancel", () => galleryDialog.close());
galleryDialog.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});
galleryDialog.addEventListener("close", () => {
  pointerWithinComparison = comparisonFrame.matches(":hover");
  syncViewerCursorMode();
  lastGalleryTrigger?.focus();
});

document.addEventListener("keydown", (event) => {
  if (!galleryDialog.open) return;
  if (event.key === "ArrowLeft") {
    activeImageIndex = (activeImageIndex - 1 + activeGallery.images.length) % activeGallery.images.length;
    showGalleryImage();
  }
  if (event.key === "ArrowRight") {
    activeImageIndex = (activeImageIndex + 1) % activeGallery.images.length;
    showGalleryImage();
  }
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = {
  name: { input: form.elements.name, error: document.querySelector("#name-error") },
  email: { input: form.elements.email, error: document.querySelector("#email-error") },
  phone: { input: form.elements.phone, error: document.querySelector("#phone-error") },
  message: { input: form.elements.message, error: document.querySelector("#message-error") },
};

const setFieldError = (field, message) => {
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
};

Object.values(fields).forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    if (error.textContent) setFieldError({ input, error }, "");
    formStatus.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const values = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    phone: fields.phone.input.value.trim(),
    message: fields.message.input.value.trim(),
  };
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  const phoneIsValid = !values.phone || /^[+\d\s()-]{8,18}$/.test(values.phone);

  setFieldError(fields.name, values.name ? "" : "Խնդրում ենք նշել ձեր անունը։");
  setFieldError(fields.email, !values.email ? "Խնդրում ենք նշել էլեկտրոնային հասցեն։" : emailIsValid ? "" : "Խնդրում ենք ստուգել էլեկտրոնային հասցեի ձևաչափը։");
  setFieldError(fields.phone, phoneIsValid ? "" : "Խնդրում ենք ստուգել հեռախոսահամարի ձևաչափը։");
  setFieldError(fields.message, values.message ? "" : "Խնդրում ենք գրել հաղորդագրությունը։");

  const firstInvalid = Object.values(fields).find(({ input }) => input.getAttribute("aria-invalid") === "true");
  if (firstInvalid) {
    formStatus.textContent = "Կան լրացման ենթակա կամ ստուգման կարիք ունեցող դաշտեր։";
    firstInvalid.input.focus();
    return;
  }

  const subject = encodeURIComponent(`Կայքի հարցում՝ ${values.name}`);
  const body = encodeURIComponent(
    `Անուն՝ ${values.name}\nԷլ․ փոստ՝ ${values.email}\nՀեռախոս՝ ${values.phone || "նշված չէ"}\n\n${values.message}`,
  );
  window.location.href = `mailto:axsisstudio@mail.ru?subject=${subject}&body=${body}`;
  formStatus.textContent = "Նամակը պատրաստ է․ ուղարկումն ավարտելու համար հաստատեք այն ձեր փոստային հավելվածում։";
});

const cursorMedia = window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 861px)");
const cursor = document.querySelector(".custom-cursor");
let customCursorTrackingReady = false;
let pointerWithinComparison = false;
let pointerWithinPanorama = false;
const syncViewerCursorMode = () => {
  const viewerActive = galleryDialog.open || pointerWithinComparison || pointerWithinPanorama;
  document.body.classList.toggle("native-viewer-cursor", viewerActive);
  document.body.classList.toggle(
    "has-custom-cursor",
    customCursorTrackingReady
      && cursorMedia.matches
      && !reducedMotionPreference.matches
      && !viewerActive,
  );
};
comparisonFrame.addEventListener("pointerenter", () => {
  pointerWithinComparison = true;
  syncViewerCursorMode();
});
comparisonFrame.addEventListener("pointerleave", () => {
  pointerWithinComparison = false;
  syncViewerCursorMode();
});
comparisonControl.addEventListener("pointerdown", () => {
  pointerWithinComparison = true;
  syncViewerCursorMode();
});
const finishComparisonPointerInteraction = () => {
  pointerWithinComparison = comparisonFrame.matches(":hover");
  syncViewerCursorMode();
};
comparisonControl.addEventListener("pointerup", finishComparisonPointerInteraction);
comparisonControl.addEventListener("pointercancel", finishComparisonPointerInteraction);
const syncPanoramaPointerMode = () => {
  pointerWithinPanorama = activePanoramaPointer !== null || panoramaViewer.matches(":hover");
  syncViewerCursorMode();
};
panoramaViewer.addEventListener("pointerenter", syncPanoramaPointerMode);
panoramaViewer.addEventListener("pointerleave", syncPanoramaPointerMode);
panoramaViewer.addEventListener("pointerdown", syncPanoramaPointerMode);
panoramaViewer.addEventListener("pointerup", syncPanoramaPointerMode);
panoramaViewer.addEventListener("pointercancel", syncPanoramaPointerMode);
cursorMedia.addEventListener("change", syncViewerCursorMode);
reducedMotionPreference.addEventListener("change", syncViewerCursorMode);
if (cursorMedia.matches && !reducedMotion) {
  customCursorTrackingReady = true;
  syncViewerCursorMode();
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let cursorX = pointerX;
  let cursorY = pointerY;
  let cursorFrame = 0;

  const renderCursor = () => {
    cursorX += (pointerX - cursorX) * 0.24;
    cursorY += (pointerY - cursorY) * 0.24;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    if (Math.abs(pointerX - cursorX) > 0.2 || Math.abs(pointerY - cursorY) > 0.2) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
    } else {
      cursorFrame = 0;
    }
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!cursorFrame) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
    }
  }, { passive: true });

  document.querySelectorAll("a, button, input, textarea").forEach((element) => {
    element.addEventListener("pointerenter", () => cursor.classList.add("is-over-control"));
    element.addEventListener("pointerleave", () => cursor.classList.remove("is-over-control"));
  });
}

if (!reducedMotion) {
  gsap.utils.toArray("[data-reveal]").forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          toggleActions: "play reverse play reverse",
        },
      },
    );
  });

  gsap.to(".hero__image-wrap", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });
}
