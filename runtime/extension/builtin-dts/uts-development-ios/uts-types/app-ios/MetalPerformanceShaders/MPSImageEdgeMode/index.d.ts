/**
 * The options used to control the edge behavior of an image filter when it reads outside the bounds of a source texture.
 */
export enum MPSImageEdgeMode{
    zero,
    clamp,
    mirror,
    mirrorWithEdge,
    constant,
}