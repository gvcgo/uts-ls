export * from "./SheenColor"
export * from "./AnisotropyAngle"
export * from "./AnisotropyLevel"
export * from "./AmbientOcclusion"
export * from "./Normal"
export * from "./ClearcoatRoughness"
export * from "./Clearcoat"
export * from "./Opacity"
export * from "./Blending"
export * from "./Specular"
export * from "./EmissiveColor"
export * from "./Roughness"
export * from "./Metallic"
export * from "./BaseColor"

import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class PhysicallyBasedMaterial{
    constructor();
    baseColor: RealityFoundation.PhysicallyBasedMaterial.BaseColor
    metallic: RealityFoundation.PhysicallyBasedMaterial.Metallic
    roughness: RealityFoundation.PhysicallyBasedMaterial.Roughness
    emissiveColor: RealityFoundation.PhysicallyBasedMaterial.EmissiveColor
    emissiveIntensity: Swift.Float
    specular: RealityFoundation.PhysicallyBasedMaterial.Specular
    clearcoat: RealityFoundation.PhysicallyBasedMaterial.Clearcoat
    clearcoatRoughness: RealityFoundation.PhysicallyBasedMaterial.ClearcoatRoughness
    opacityThreshold: Swift.Float
    faceCulling: RealityFoundation.MaterialParameterTypes.FaceCulling
    blending: RealityFoundation.PhysicallyBasedMaterial.Blending
    normal: RealityFoundation.PhysicallyBasedMaterial.Normal
    ambientOcclusion: RealityFoundation.PhysicallyBasedMaterial.AmbientOcclusion
    anisotropyLevel: RealityFoundation.PhysicallyBasedMaterial.AnisotropyLevel
    anisotropyAngle: RealityFoundation.PhysicallyBasedMaterial.AnisotropyAngle
    sheen: RealityFoundation.PhysicallyBasedMaterial.SheenColor
    textureCoordinateTransform: RealityFoundation.MaterialParameterTypes.TextureCoordinateTransform
    secondaryTextureCoordinateTransform: RealityFoundation.MaterialParameterTypes.TextureCoordinateTransform
}