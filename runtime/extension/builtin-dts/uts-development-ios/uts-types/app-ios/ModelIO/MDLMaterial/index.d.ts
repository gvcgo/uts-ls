import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A collection of material properties that together describe the intended surface appearance for rendering a 3D object.
 */
export class MDLMaterial extends ObjectiveC.NSObject{
    /**
     * Initializes a material 
     * @paramLabel name
     * @paramLabel scatteringFunction
     */
    constructor(name: Swift.String, scatteringFunction: ModelIO.MDLScatteringFunction);
    /**
     * Adds a new material property to or replaces an existing material property in the material.
     * @paramLabel _
     */
    setProperty(param1: ModelIO.MDLMaterialProperty): void;
    /**
     * Removes the specified material property from the material.
     * @paramLabel _
     */
    remove(param1: ModelIO.MDLMaterialProperty): void;
    /**
     * Returns the material property with the specified name.
     * @paramLabel _
     */
    propertyNamed(param1: Swift.String): ModelIO.MDLMaterialProperty;
    /**
     * Returns the material property for the specified material semantic.
     * @paramLabel with
     */
    property(_with: ModelIO.MDLMaterialSemantic): ModelIO.MDLMaterialProperty;
    /**
     * @paramLabel with
     */
    properties(_with: ModelIO.MDLMaterialSemantic): ModelIO.MDLMaterialProperty[];
    /**
     * Removes all material properties from the material.
     */
    removeAllProperties(): void;
    /**
     * @paramLabel with
     */
    resolveTextures(_with: ModelIO.MDLAssetResolver): void;
    /**
     * @paramLabel using
     */
    loadTextures(using: ModelIO.MDLAssetResolver): void;
    /**
     * The collection of material properties that define the material’s response to light.
     */
    scatteringFunction: ModelIO.MDLScatteringFunction
    /**
     * A descriptive name for the material.
     */
    name: Swift.String
    /**
     * Another material object from which this material’s properties are derived.
     */
    base: ModelIO.MDLMaterial
    /**
     * The number of material properties in the material.
     */
    count: Swift.Int
    materialFace: ModelIO.MDLMaterialFace
    /**
     * Initializes a material 
     */
    constructor();
}