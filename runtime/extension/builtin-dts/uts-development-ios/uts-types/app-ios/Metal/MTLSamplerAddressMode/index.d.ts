/**
 * Modes that determine the texture coordinate at each pixel when a fetch falls outside the bounds of a texture.
 */
export enum MTLSamplerAddressMode{
    clampToEdge,
    mirrorClampToEdge,
    repeat,
    mirrorRepeat,
    clampToZero,
    clampToBorderColor,
}