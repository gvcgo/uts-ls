import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

/**
 * A set of material properties that describes a basic shading model for materials, and the superclass for more complex shading models.
 */
export class MDLScatteringFunction extends ObjectiveC.NSObject{
    /**
     * A descriptive name for the scattering function.
     */
    name: Swift.String
    /**
     * The inherent color of the material, to be used as a modulator during shading.
     */
    baseColor: ModelIO.MDLMaterialProperty
    /**
     * The color emitted as radiance from a material’s surface.
     */
    emission: ModelIO.MDLMaterialProperty
    /**
     * The intensity of specular highlights on the material’s surface.
     */
    specular: ModelIO.MDLMaterialProperty
    /**
     * The index of refraction for the medium surrounding a material.
     */
    materialIndexOfRefraction: ModelIO.MDLMaterialProperty
    /**
     * The index of refraction for a material itself.
     */
    interfaceIndexOfRefraction: ModelIO.MDLMaterialProperty
    /**
     * The variation in the surface normal vectors in a material, relative to model coordinate space.
     */
    normal: ModelIO.MDLMaterialProperty
    /**
     * The attenuation of ambient light due to local geometry variations on a surface.
     */
    ambientOcclusion: ModelIO.MDLMaterialProperty
    /**
     * The scaling factor for ambient occlusion shading.
     */
    ambientOcclusionScale: ModelIO.MDLMaterialProperty
    constructor();
}