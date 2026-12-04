/**
 * Options for the shape and style of illumination provided by a light, used by the 
 property.
 */
export enum MDLLightType{
    unknown,
    ambient,
    directional,
    spot,
    point,
    linear,
    discArea,
    rectangularArea,
    superElliptical,
    photometric,
    probe,
    environment,
}