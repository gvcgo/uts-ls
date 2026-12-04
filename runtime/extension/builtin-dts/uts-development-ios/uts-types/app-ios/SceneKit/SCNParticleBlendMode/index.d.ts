/**
 * Options for combining source and destination pixel colors when compositing particles during rendering, used by the 
 property.
 */
export enum SCNParticleBlendMode{
    additive,
    subtract,
    multiply,
    screen,
    alpha,
    replace,
}