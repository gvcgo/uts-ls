import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A definition for one specific aspect of the rendering parameters for a material.
 */
export class MDLMaterialProperty extends ObjectiveC.NSObject{
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel float
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, float: Swift.Float);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel float2
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, float2: Swift.SIMD2<Swift.Float>);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel float3
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, float3: Swift.SIMD3<Swift.Float>);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel float4
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, float4: Swift.SIMD4<Swift.Float>);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel matrix4x4
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, matrix4x4: simd.simd_float4x4);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel url
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, url: Foundation.URL);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel string
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, _string: Swift.String);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel textureSampler
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, textureSampler: ModelIO.MDLTextureSampler);
    /**
     * Initializes a material property with a 4 x 4 matrix value.
     * @paramLabel name
     * @paramLabel semantic
     * @paramLabel color
     */
    constructor(name: Swift.String, semantic: ModelIO.MDLMaterialSemantic, color: CoreGraphics.CGColor);
    /**
     * Sets the material property’s attributes to those of the specified material property.
     * @paramLabel _
     */
    setProperties(param1: ModelIO.MDLMaterialProperty): void;
    /**
     * The semantic meaning for the material property’s value.
     */
    semantic: ModelIO.MDLMaterialSemantic
    /**
     * The data type stored in the material property’s value.
     */
    type: ModelIO.MDLMaterialPropertyType
    /**
     * A descriptive name for the material property.
     */
    name: Swift.String
    /**
     * The string value for the material.
     */
    stringValue: Swift.String
    /**
     * The URL value for the material property—typically, the URL to a texture image.
     */
    urlValue: Foundation.URL
    /**
     * A texture sampler object that provides the texture image value for the material property.
     */
    textureSamplerValue: ModelIO.MDLTextureSampler
    /**
     * The color value for the material property.
     */
    color: CoreGraphics.CGColor
    /**
     * The scalar floating-point value for the material property. 
     */
    floatValue: Swift.Float
    /**
     * The 2-component floating-point vector value for the material property. 
     */
    float2Value: Swift.SIMD2<Swift.Float>
    /**
     * The 3-component floating-point vector value for the material property. 
     */
    float3Value: Swift.SIMD3<Swift.Float>
    /**
     * The 4-component floating-point vector value for the material property. 
     */
    float4Value: Swift.SIMD4<Swift.Float>
    /**
     * The 4 x 4 floating-point matrix value for the material property.
     */
    matrix4x4: simd.simd_float4x4
    luminance: Swift.Float
}