/**
 * Options for the data type of a material property, used by the 
 property.
 */
export enum MDLMaterialPropertyType{
    none,
    string,
    URL,
    texture,
    color,
    float,
    float2,
    float3,
    float4,
    matrix44,
    buffer,
}