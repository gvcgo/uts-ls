import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

/**
 * A set of material properties that describes a physically realistic shading model for materials.
 */
export class MDLPhysicallyPlausibleScatteringFunction extends ModelIO.MDLScatteringFunction{
    version: Swift.Int
    /**
     * The degree to which light scatters under the surface of the material.
     */
    subsurface: ModelIO.MDLMaterialProperty
    /**
     * The degree to which the material appears as a dielectric surface (lower values) or as a metal (higher values).
     */
    metallic: ModelIO.MDLMaterialProperty
    /**
     * The tendency of the material to generate specular highlights.
     */
    specularAmount: ModelIO.MDLMaterialProperty
    /**
     * The balance of color for specular highlights, between the light color (lower values) and the material’s base color (at higher values).
     */
    specularTint: ModelIO.MDLMaterialProperty
    /**
     * The degree to which a material appears smooth, affecting both diffuse and specular response.
     */
    roughness: ModelIO.MDLMaterialProperty
    /**
     * The degree to which specular highlights elongate in the direction of the local tangent basis.
     */
    anisotropic: ModelIO.MDLMaterialProperty
    /**
     * The angle at which anisotropic effects are rotated relative to the local tangent basis. 
     */
    anisotropicRotation: ModelIO.MDLMaterialProperty
    /**
     * The intensity of highlights that appear only at glancing angles on a material’s surface.
     */
    sheen: ModelIO.MDLMaterialProperty
    /**
     * The balance of color for highlights that appear only at glancing angles, between the light color (lower values) and the material’s base color (at higher values).
     */
    sheenTint: ModelIO.MDLMaterialProperty
    /**
     * The intensity of a second specular highlight, similar to the gloss that results from a clear coat on an automotive finish.
     */
    clearcoat: ModelIO.MDLMaterialProperty
    /**
     * The sharpness of a second specular highlight, similar to the gloss that results from a clear coat on an automotive finish.
     */
    clearcoatGloss: ModelIO.MDLMaterialProperty
    constructor();
}