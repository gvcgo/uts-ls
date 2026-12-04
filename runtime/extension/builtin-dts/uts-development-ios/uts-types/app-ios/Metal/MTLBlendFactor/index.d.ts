/**
 * The source and destination blend factors are often needed to complete specification of a blend operation. In most cases, the blend factor for both RGB values (
) and alpha values (
) are similar to one another, but in some cases, such as 
, the blend factor is slightly different. Four blend factors (
, 
, 
, and 
) refer to a constant blend color value that is set by the 
 method of 
.
 */
export enum MTLBlendFactor{
    zero,
    one,
    sourceColor,
    oneMinusSourceColor,
    sourceAlpha,
    oneMinusSourceAlpha,
    destinationColor,
    oneMinusDestinationColor,
    destinationAlpha,
    oneMinusDestinationAlpha,
    sourceAlphaSaturated,
    blendColor,
    oneMinusBlendColor,
    blendAlpha,
    oneMinusBlendAlpha,
    source1Color,
    oneMinusSource1Color,
    source1Alpha,
    oneMinusSource1Alpha,
}