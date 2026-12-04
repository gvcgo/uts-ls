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
export * from "./CustomMaterialTexture"
export * from "./Custom"
export * from "./LightingModel"
export * from "./SurfaceShader"
export * from "./GeometryModifier"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export class CustomMaterial{
    /**
     * @paramLabel surfaceShader
     * @paramLabel geometryModifier
     * @paramLabel lightingModel
     */
    constructor(surfaceShader: RealityFoundation.CustomMaterial.SurfaceShader, geometryModifier: RealityFoundation.CustomMaterial.GeometryModifier, lightingModel: RealityFoundation.CustomMaterial.LightingModel);
    /**
     * @paramLabel from
     * @paramLabel surfaceShader
     * @paramLabel geometryModifier
     */
    constructor(from: RealityKit.Material, surfaceShader: RealityFoundation.CustomMaterial.SurfaceShader, geometryModifier: RealityFoundation.CustomMaterial.GeometryModifier);
    /**
     * @paramLabel from
     * @paramLabel geometryModifier
     */
    constructor(from: RealityKit.Material, geometryModifier: RealityFoundation.CustomMaterial.GeometryModifier);
    lightingModel: RealityFoundation.CustomMaterial.LightingModel
    baseColor: RealityFoundation.CustomMaterial.BaseColor
    metallic: RealityFoundation.CustomMaterial.Metallic
    roughness: RealityFoundation.CustomMaterial.Roughness
    emissiveColor: RealityFoundation.CustomMaterial.EmissiveColor
    specular: RealityFoundation.CustomMaterial.Specular
    opacityThreshold: Swift.Float
    faceCulling: RealityFoundation.MaterialParameterTypes.FaceCulling
    blending: RealityFoundation.CustomMaterial.Blending
    normal: RealityFoundation.CustomMaterial.Normal
    ambientOcclusion: RealityFoundation.CustomMaterial.AmbientOcclusion
    clearcoat: RealityFoundation.CustomMaterial.Clearcoat
    clearcoatRoughness: RealityFoundation.CustomMaterial.ClearcoatRoughness
    textureCoordinateTransform: RealityFoundation.MaterialParameterTypes.TextureCoordinateTransform
    secondaryTextureCoordinateTransform: RealityFoundation.MaterialParameterTypes.TextureCoordinateTransform
    custom: RealityFoundation.CustomMaterial.Custom
}