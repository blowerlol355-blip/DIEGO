#include <skinning_pars_vertex>
#include ../includes/avatar-progress/vertex.glsl;

varying vec2 vUv;
varying float vRestY;

void main() {
    vRestY = position.y;
    vUv = uv;

    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    #include <project_vertex>

    vModelProgress = getModelProgress(transformed);
}
