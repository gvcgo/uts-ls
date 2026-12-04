/**
 * The dimension of each image, including whether multiple images are arranged into an array or a cube.
 */
export enum MTLTextureType{
    type1D,
    type1DArray,
    type2D,
    type2DArray,
    type2DMultisample,
    typeCube,
    typeCubeArray,
    type3D,
    type2DMultisampleArray,
    typeTextureBuffer,
}