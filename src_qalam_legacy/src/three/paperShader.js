import * as THREE from "three";

/**
 * Paper bending, injected into MeshStandardMaterial so real lights and
 * shadows keep working. The same displacement is used for the shadow-depth
 * material so cast shadows follow the sheet.
 */

const shared = {
  uTime: { value: 0 },
  uBreeze: { value: 1 },
};

export function setPaperTime(time) {
  shared.uTime.value = time;
}

export function setPaperBreeze(value) {
  shared.uBreeze.value = value;
}

const bendGLSL = `
  uniform float uTime;
  uniform float uBreeze;
  uniform float uPageSide;
  uniform float uPageW;
  uniform float uPageH;

  float qalamBend(float edge, float v, float time) {
    float gutter = -0.138 * pow(1.0 - smoothstep(0.0, 0.225, edge), 2.0);
    float curl = 0.030 * pow(edge, 3.6);
    float drift = 0.010
      * sin(v * 5.1 + time * 0.62 + 0.9)
      * smoothstep(0.56, 1.0, edge)
      * (0.45 + 0.55 * sin(time * 0.23 + 1.1));
    return gutter + curl + drift;
  }
`;

function pageEdgeGLSL() {
  return `
    float qEdge = uPageSide > 0.0
      ? (position.x + uPageW * 0.5) / uPageW
      : (uPageW * 0.5 - position.x) / uPageW;
    qEdge = clamp(qEdge, 0.0, 1.0);
  `;
}

function injectUniforms(shader, { side, width, height }) {
  shader.uniforms.uTime = shared.uTime;
  shader.uniforms.uBreeze = shared.uBreeze;
  shader.uniforms.uPageSide = { value: side };
  shader.uniforms.uPageW = { value: width };
  shader.uniforms.uPageH = { value: height };
}

function patchStandardFragment(shader) {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
       varying float vPageEdge;`,
    )
    .replace(
      "#include <map_fragment>",
      `#include <map_fragment>
       // The gutter falls into shadow; the fore-edge catches a little light.
       float qGutter = smoothstep(0.0, 0.15, vPageEdge);
       diffuseColor.rgb *= mix(0.80, 1.0, qGutter);
       float qEdgeLight = smoothstep(0.82, 1.0, vPageEdge);
       diffuseColor.rgb *= mix(1.0, 1.018, qEdgeLight);`,
    );
}

export function createPaperMaterial({
  map,
  side = 1,
  width = 1.5,
  height = 2.14,
  bumpMap = null,
}) {
  const material = new THREE.MeshStandardMaterial({
    map,
    color: 0xffffff,
    roughness: 0.93,
    metalness: 0,
    envMapIntensity: 0.32,
    bumpMap,
    bumpScale: 0.0018,
  });

  material.onBeforeCompile = (shader) => {
    injectUniforms(shader, { side, width, height });

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         varying float vPageEdge;
         ${bendGLSL}`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        `
         ${pageEdgeGLSL()}
         float qEps = 0.0035;
         float qV = clamp(position.z / uPageH + 0.5, 0.0, 1.0);
         float qDxDe =
           qalamBend(clamp(qEdge + qEps, 0.0, 1.0), qV, uTime) -
           qalamBend(clamp(qEdge - qEps, 0.0, 1.0), qV, uTime);
         qDxDe /= (2.0 * qEps);
         float qDx = qDxDe * (uPageSide > 0.0 ? 1.0 : -1.0) / uPageW;
         float qDzDe =
           qalamBend(qEdge, clamp(qV + qEps, 0.0, 1.0), uTime) -
           qalamBend(qEdge, clamp(qV - qEps, 0.0, 1.0), uTime);
         qDzDe /= (2.0 * qEps);
         float qDz = qDzDe / uPageH;
         vec3 objectNormal = normalize(vec3(-qDx, 1.0, -qDz));
        `,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         ${pageEdgeGLSL()}
         float qVv = clamp(position.z / uPageH + 0.5, 0.0, 1.0);
         transformed.y += qalamBend(qEdge, qVv, uTime) * uBreeze;
         vPageEdge = qEdge;`,
      );

    patchStandardFragment(shader);
  };

  material.customProgramCacheKey = () => `qalam-paper-${side}`;

  const depthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
  });

  depthMaterial.onBeforeCompile = (shader) => {
    injectUniforms(shader, { side, width, height });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         ${bendGLSL}`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         ${pageEdgeGLSL()}
         float qVd = clamp(position.z / uPageH + 0.5, 0.0, 1.0);
         transformed.y += qalamBend(qEdge, qVd, uTime) * uBreeze;`,
      );
  };

  depthMaterial.customProgramCacheKey = () => `qalam-paper-depth-${side}`;

  return { material, depthMaterial };
}
