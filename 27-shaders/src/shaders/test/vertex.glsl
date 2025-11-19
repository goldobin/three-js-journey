uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 modelMatrix;

uniform vec2 uFrequency;
uniform float uTime;

attribute vec3 position;
attribute vec2 uv;

varying vec2 vUv;
varying float vElevation;

void main() {
    vec4 modelPos = modelMatrix * vec4(position, 1.0);
    float elevation = (
    sin(modelPos.x * uFrequency.x - uTime) * 0.1 +
    sin(modelPos.y * uFrequency.y + uTime * 0.5) * 0.1
    );

    modelPos.z += elevation;

    // modelPos.z += aRand * 0.05;

    vec4 viewPos = viewMatrix * modelPos;
    vec4 projectedPos = projectionMatrix * viewPos;

    vUv = uv;
    vElevation = elevation;
    gl_Position = projectedPos;
}