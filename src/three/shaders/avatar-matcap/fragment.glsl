#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uMatcap;
uniform vec3 uTint;
uniform vec3 uLowerTint;
uniform float uSplitY;
uniform float uPartId;

varying vec3 vViewPosition;
varying vec3 vNormal;
varying float vRestY;
varying vec3 vRestPos;

// Renders Diego's light sky-blue & crisp white vertical-pinstripe cotton shirt fabric
vec3 getStripedShirtFabric(float stripeCoord, float lighting) {
    vec3 skyBlue = vec3(0.66, 0.80, 0.96);
    vec3 crispWhite = vec3(0.95, 0.97, 1.00);
    // Fine woven vertical pinstripes
    float wave = sin(stripeCoord * 142.0);
    float whiteStripe = smoothstep(0.25, 0.62, wave);
    vec3 baseCloth = mix(skyBlue, crispWhite, whiteStripe * 0.88);
    return baseCloth * lighting;
}

void main() {
    vec3 viewDir = normalize(vViewPosition);

    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
    vec3 y = cross(viewDir, x);
    vec2 uv = vec2(dot(x, vNormal), dot(y, vNormal)) * 0.495 + 0.5;

    vec3 matcapSample = texture2D(uMatcap, uv).rgb;
    vec3 tint = vRestY < uSplitY ? uLowerTint : uTint;
    vec3 matcapColor = matcapSample * tint;

    // Neutral cloth lighting scalar derived from matcap luminance (keeps soft 3D cartoon shading!)
    float clothLight = clamp(dot(matcapSample, vec3(0.3333)) * 1.48 + 0.18, 0.42, 1.14);

    // 1) Upper Shirt Mesh (uPartId == 1.0, Y >= 3.2):
    //    Open oversized light sky-blue pinstripe button-up shirt over a crisp white crew-neck T-shirt
    if (uPartId > 0.5 && uPartId < 1.5 && vRestY >= 3.2) {
        float centerX = 0.482;
        float dx = vRestPos.x - centerX;
        float adx = abs(dx);
        float isFront = 1.0 - smoothstep(0.45, 0.53, vRestPos.z);

        // Open button-up gap down the center chest (wider near the open collar, narrower down stomach)
        float openHalfW = mix(0.092, 0.168, smoothstep(3.84, 5.02, vRestY));

        if (isFront > 0.5 && adx < openHalfW) {
            // Crisp white crew-neck undershirt underneath
            vec3 whiteTee = vec3(0.95, 0.965, 0.99) * clothLight;

            // Subtle crew-neck collar rib at Y ~ 4.96..5.05
            float collarRib = smoothstep(4.94, 4.97, vRestY) * (1.0 - smoothstep(4.99, 5.02, vRestY));
            whiteTee *= (1.0 - collarRib * 0.08);

            // Soft realistic inner drop-shadow cast by the two open overshirt plackets onto the white tee
            float edgeDist = openHalfW - adx;
            float placketShadow = 1.0 - (1.0 - smoothstep(0.0, 0.032, edgeDist)) * 0.18;
            matcapColor = whiteTee * placketShadow;
        } else {
            // Determine stripe coordinate: vertical on front/back torso, lengthwise on T-pose upper sleeves
            float isSleeve = max(
                1.0 - smoothstep(-0.16, -0.04, vRestPos.x),
                smoothstep(1.00, 1.12, vRestPos.x)
            );
            float torsoCoord = vRestPos.x;
            float sleeveCoord = vRestPos.z + vRestPos.y * 0.25;
            float stripeCoord = mix(torsoCoord, sleeveCoord, isSleeve);

            vec3 shirtColor = getStripedShirtFabric(stripeCoord, clothLight);

            // Front vertical button plackets bordering the center opening
            if (isFront > 0.5) {
                float placketOuter = openHalfW + 0.040;
                if (adx >= openHalfW && adx < placketOuter) {
                    // Clean folded placket band + subtle inner/outer seam lines
                    float seam = (1.0 - smoothstep(0.0, 0.006, adx - openHalfW))
                               + (1.0 - smoothstep(0.0, 0.005, placketOuter - adx));
                    shirtColor = mix(shirtColor, vec3(0.84, 0.91, 0.99) * clothLight, 0.35);
                    shirtColor *= (1.0 - clamp(seam, 0.0, 1.0) * 0.14);

                    // Small pearlescent white shirt buttons on one placket (dx > 0)
                    if (dx > 0.0) {
                        float btnX = openHalfW + 0.020;
                        for (int b = 0; b < 4; b++) {
                            float btnY = 4.02 + float(b) * 0.24;
                            float dBtn = length(vec2(adx - btnX, (vRestY - btnY) * 0.85));
                            float btnMask = 1.0 - smoothstep(0.009, 0.013, dBtn);
                            shirtColor = mix(shirtColor, vec3(0.98, 0.99, 1.0) * clothLight, btnMask);
                        }
                    }
                }

                // Subtle tonal sky-blue floral line-art embroidery on Diego's left chest/shoulder (dx < 0)
                vec2 flCenter = vec2(0.18, 4.67);
                vec2 fp = vRestPos.xy - flCenter;
                float r = length(fp);
                if (r < 0.17) {
                    float ang = atan(fp.y, fp.x);
                    float petalR = 0.095 + 0.048 * cos(ang * 5.0 - 0.4);
                    float petalOutline = 1.0 - smoothstep(0.004, 0.011, abs(r - petalR));
                    float centerRing = 1.0 - smoothstep(0.004, 0.010, abs(r - 0.024));
                    float embMask = clamp(petalOutline + centerRing, 0.0, 1.0) * (1.0 - smoothstep(0.14, 0.17, r));
                    vec3 embBlue = vec3(0.45, 0.64, 0.88) * clothLight;
                    shirtColor = mix(shirtColor, embBlue, embMask * 0.55);
                }
            }

            matcapColor = shirtColor;
        }
    }

    // 2) Wide Oversized 3/4 Rolled Shirt Sleeves on upper/mid-forearm region of skin mesh (uPartId == 2.0)
    if (uPartId > 1.5 && uPartId < 2.5 && vRestY >= 3.5) {
        bool inLeftSleeve = (vRestPos.x >= -0.94 && vRestPos.x <= -0.44);
        bool inRightSleeve = (vRestPos.x >= 1.42 && vRestPos.x <= 1.92);

        if (inLeftSleeve || inRightSleeve) {
            // Derive neutral bright cloth shading from skin matcap luminance so sleeves match torso seamlessly
            float armLight = clamp(dot(matcapSample, vec3(0.3333)) * 1.42 + 0.22, 0.45, 1.14);
            float sleeveCoord = vRestPos.z + vRestPos.y * 0.25;
            vec3 sleeveColor = getStripedShirtFabric(sleeveCoord, armLight);

            // Folded rolled-cuff seam line ~0.09 inward from the mid-forearm cuff edge
            float distFromCuff = inLeftSleeve ? (vRestPos.x - (-0.94)) : (1.92 - vRestPos.x);
            float cuffSeam = 1.0 - smoothstep(0.0, 0.010, abs(distFromCuff - 0.095));
            float cuffEdgeShade = 1.0 - (1.0 - smoothstep(0.0, 0.018, distFromCuff)) * 0.16;
            // On the turned-up cuff band, stripes run subtly cross-grain / brighter folded cotton
            if (distFromCuff < 0.095) {
                sleeveColor = mix(sleeveColor, vec3(0.83, 0.90, 0.99) * armLight, 0.30);
            }
            matcapColor = sleeveColor * (1.0 - cuffSeam * 0.18) * cuffEdgeShade;
        }
    }

    float progress = getProgress();

    matcapColor = applyAmbient(matcapColor);

    gl_FragColor = vec4(matcapColor, progress);
}
