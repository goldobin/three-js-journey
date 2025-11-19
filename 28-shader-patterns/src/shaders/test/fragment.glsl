varying vec2 vUv;

mat2 rotate2d(float _angle){
    return mat2(cos(_angle),-sin(_angle), sin(_angle),cos(_angle));
}

float random(vec2 seed) {
    return fract(sin(dot(seed.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
    // Pattern 3
    //    float s = vUv.x;

    // Pattern 4
    //    float s = vUv.y;

    // Pattern 5
    //    float s = 1.0 - vUv.y;

    // Parttern 7: Smooth
    //    float parts = 5.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.y / part) * part;
    //    float s = (vUv.y - s1) * parts;

    // Parttern 8: Smooth
    //    float parts = 5.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.y / part) * part;
    //    float s = step(0.5, (vUv.y - s1) * parts);


    // Parttern 9: Smooth
    //    float parts = 10.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.y / part) * part;
    //    float s = step(0.9, (vUv.y - s1) * parts);

    // Parttern 10: Smooth
    //    float parts = 7.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.x / part) * part;
    //    float s = step(0.9, (vUv.x - s1) * parts);

    // Parttern 11: Smooth
    //    float parts = 7.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.x / part) * part;
    //    float s2 = floor(vUv.y / part) * part;
    //    float s = step(0.9, (vUv.x - s1) * parts) + step(0.9, (vUv.y - s2) * parts);


    // Parttern 12: Smooth
    //    float parts = 7.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.x / part) * part;
    //    float s2 = floor(vUv.y / part) * part;
    //    float s = step(0.9, (vUv.x - s1) * parts) * step(0.9, (vUv.y - s2) * parts);

    // Parttern 13: Smooth
    //    float parts = 7.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.x / part) * part;
    //    float s2 = floor(vUv.y / part) * part;
    //    float s = step(0.4, (vUv.x - s1) * parts) * step(0.8, (vUv.y - s2) * parts);

    // Parttern 14: Smooth
    //    float parts = 7.0;
    //    float part = 1.0 / parts;
    //    float s1 = floor(vUv.x / part) * part;
    //    float s2 = floor(vUv.y / part) * part;
    //    float s = step(0.4, (vUv.x - s1) * parts) * step(0.8, (vUv.y - s2) * parts);
    //    s += step(0.8, (vUv.x - s1) * parts) * step(0.4, (vUv.y - s2) * parts);

    // Parttern 15: Smooth
    //        float parts = 7.0;
    //        float barX = step(0.4, mod(vUv.x * parts, 1.0)) * step(0.8, mod(vUv.y * parts + 0.2, 1.0));
    //        float barY = step(0.4, mod(vUv.y * parts, 1.0)) * step(0.8, mod(vUv.x * parts + 0.2, 1.0));
    //
    //        float s = barX + barY;

     // Parttern 16: Smooth
    //     float s = 1.0 - (sin(vUv.x * 3.14) / 2.0 + 0.5);
    //     float s = 0.6 * pow((vUv.x - 0.5) * 5.5, 2.0);

    // Pattern 17
    //    float s = min(abs(vUv.x - 0.5), abs(vUv.y - 0.5));


    // Pattern 18
    //    float s = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5));

    // Pattern 19
    //    float s = step(0.25, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));

    // Pattern 20
    //    float s1 = step(0.1, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
    //    float s2 = 1.0 - step(0.25, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
    //    float s = s1 * s2 + 0.1;

    // Pattern 21
    //    float parts = 7.0;
    //    float s = floor(vUv.x * parts) / parts;

    // Pattern 22
    //    float parts = 7.0;
    //    float s = floor(vUv.x * parts)/ parts * floor(vUv.y * parts) / parts;

    // Pattern 23

    float s = random(vUv);

    //vec2 color = vec2(s, s);
     gl_FragColor = vec4(s, s, s, 1.0);
}