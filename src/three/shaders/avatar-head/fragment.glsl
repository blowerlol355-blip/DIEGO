#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uHeadTexture;
uniform vec2 uHeadTextureSize;
uniform vec3 uSkinColor;

varying vec2 vUv;
varying float vRestY;

void main() {
    vec4 tex = texture2D(uHeadTexture, vUv);

    bool isFaceSkin = (vUv.x < 0.56 && vUv.y < 0.48);
    bool isEar = (vUv.x > 0.58 && vUv.x < 0.75 && vUv.y < 0.20) || (vUv.x > 0.38 && vUv.x < 0.53 && vUv.y > 0.82);

    vec3 jetBlackHair = vec3(0.062, 0.062, 0.074);
    vec3 skinBase = tex.rgb * uSkinColor;
    vec3 finalColor;

    if (isFaceSkin || isEar) {
        // Soften painted sideburn border on the face UV island into a subtle barbershop temple skin-fade
        float skinLuma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        float isPaintedHairBorder = 1.0 - smoothstep(0.32, 0.62, skinLuma);
        float templeFadeHeight = smoothstep(5.36, 5.76, vRestY);
        vec3 templeFadeTone = mix(skinBase * 0.88, jetBlackHair, 0.25 + 0.65 * templeFadeHeight);
        finalColor = mix(skinBase, templeFadeTone, isPaintedHairBorder * (0.35 + 0.65 * templeFadeHeight));
    } else {
        // Barbershop mid-low taper fade on sides and back of skull:
        // Low near ears/nape (Y ~ 5.05..5.34): closely shaved warm skin shadow
        // Mid temple/sides (Y ~ 5.34..5.68): smooth charcoal buzz-fade transition
        // Upper crown (Y >= 5.68): dense matte dark hair meeting the textured top crop
        vec3 shavedSkin = mix(uSkinColor * 0.68, skinBase * 0.82, 0.5);
        vec3 midStubble = mix(shavedSkin, jetBlackHair, 0.62);

        float lowToMid = smoothstep(5.12, 5.44, vRestY);
        float midToTop = smoothstep(5.42, 5.74, vRestY);

        vec3 fadeBand = mix(shavedSkin, midStubble, lowToMid);
        finalColor = mix(fadeBand, jetBlackHair, midToTop);
    }

    float progress = getProgress();

    gl_FragColor = vec4(applyAmbient(finalColor), progress);
}
