/**
 * Handling options for colors that are not located within the destination color space of a graphics context.
 */
export enum CGColorRenderingIntent{
    defaultIntent,
    absoluteColorimetric,
    relativeColorimetric,
    perceptual,
    saturation,
}