precision mediump float;

uniform vec3 uColor;
uniform sampler2D uTexture;

varying vec2 vUv;
varying float vElevation;

void main() {
    vec4 c = texture2D(uTexture, vUv);
    //vec4 c = vec4(vUv, 1, 1);
    c.rgb *= vElevation + 0.6;
    gl_FragColor = c;
}