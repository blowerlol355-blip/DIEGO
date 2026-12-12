#include <skinning_pars_vertex>
#include ../includes/avatar-progress/vertex.glsl;

uniform float uPartId;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying float vRestY;
varying vec3 vRestPos;

void main() {
    vRestY = position.y;
    vRestPos = position.xyz;

    #include <skinbase_vertex>
    #include <begin_vertex>

    // Oversized relaxed button-up shirt drape on upper shirt mesh (uPartId == 1.0, Y >= 3.6)
    if (uPartId > 0.5 && uPartId < 1.5 && position.y >= 3.6) {
        float dx = abs(position.x - 0.482);
        float isFront = 1.0 - smoothstep(0.45, 0.54, position.z);
        float openGap = mix(0.10, 0.17, smoothstep(3.85, 5.02, position.y));
        // Keep center-front white undershirt flush, puff out the open overshirt panels & shoulders
        float overshirtMask = mix(1.0, smoothstep(openGap - 0.01, openGap + 0.04, dx), isFront);
        float collarTaper = 1.0 - smoothstep(4.96, 5.08, position.y);
        transformed += normal * (0.020 * overshirtMask * collarTaper);
    }

    // Wide oversized 3/4 rolled shirt sleeves extending down onto mid-forearms on skin mesh (uPartId == 2.0)
    if (uPartId > 1.5 && uPartId < 2.5 && position.y >= 3.5) {
        // Left arm in T-pose: X in [-0.94 .. -0.45]; Right arm in T-pose: X in [1.43 .. 1.92]
        float leftSleeve = smoothstep(-0.955, -0.925, position.x) * (1.0 - smoothstep(-0.47, -0.43, position.x));
        float rightSleeve = smoothstep(1.41, 1.45, position.x) * (1.0 - smoothstep(1.905, 1.935, position.x));
        float inSleeve = max(leftSleeve, rightSleeve);

        // Rolled cuff band at forearm end (X ~ -0.90..-0.82 and X ~ 1.80..1.88)
        float leftCuff = smoothstep(-0.95, -0.91, position.x) * (1.0 - smoothstep(-0.84, -0.80, position.x));
        float rightCuff = smoothstep(1.78, 1.82, position.x) * (1.0 - smoothstep(1.89, 1.93, position.x));
        float cuffRidge = max(leftCuff, rightCuff);

        transformed += normal * (inSleeve * 0.034 + cuffRidge * 0.013);
    }

    #include <skinning_vertex>

    #include <project_vertex>

    vec4 skinnedNormal = vec4(0.0);
    skinnedNormal += boneMatX * vec4(normal, 0.0) * skinWeight.x;
    skinnedNormal += boneMatY * vec4(normal, 0.0) * skinWeight.y;
    skinnedNormal += boneMatZ * vec4(normal, 0.0) * skinWeight.z;
    skinnedNormal += boneMatW * vec4(normal, 0.0) * skinWeight.w;

    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = viewPosition.xyz;
    vNormal = skinnedNormal.xyz;

    vModelProgress = getModelProgress(transformed);
}
