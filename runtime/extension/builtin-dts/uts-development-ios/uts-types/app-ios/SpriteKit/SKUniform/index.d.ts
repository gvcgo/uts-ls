import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as simd from 'simd';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * A container for uniform shader data. 
 */
export class SKUniform extends ObjectiveC.NSObject{
    /**
     * The uniform’s name.
     */
    name: Swift.String
    /**
     * The uniform object’s data type.
     */
    uniformType: SpriteKit.SKUniformType
    /**
     * The receiver’s value as a SpriteKit texture.
     */
    textureValue: SpriteKit.SKTexture
    /**
     * The receiver’s value as a floating-point value.
     */
    floatValue: Swift.Float
    vectorFloat2Value: Swift.SIMD2<Swift.Float>
    vectorFloat3Value: Swift.SIMD3<Swift.Float>
    vectorFloat4Value: Swift.SIMD4<Swift.Float>
    matrixFloat2x2Value: simd.simd_float2x2
    matrixFloat3x3Value: simd.simd_float3x3
    matrixFloat4x4Value: simd.simd_float4x4
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel texture
     */
    constructor(name: Swift.String, texture: SpriteKit.SKTexture);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: Swift.Float);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel vectorFloat2
     */
    constructor(name: Swift.String, vectorFloat2: Swift.SIMD2<Swift.Float>);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel vectorFloat3
     */
    constructor(name: Swift.String, vectorFloat3: Swift.SIMD3<Swift.Float>);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel vectorFloat4
     */
    constructor(name: Swift.String, vectorFloat4: Swift.SIMD4<Swift.Float>);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel matrixFloat2x2
     */
    constructor(name: Swift.String, matrixFloat2x2: simd.simd_float2x2);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel matrixFloat3x3
     */
    constructor(name: Swift.String, matrixFloat3x3: simd.simd_float3x3);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel matrixFloat4x4
     */
    constructor(name: Swift.String, matrixFloat4x4: simd.simd_float4x4);
    /**
     * The receiver’s value as a vector of two floating-point values.
     */
    floatVector2Value: GLKit._GLKVector2
    /**
     * The receiver’s value as a vector of three floating-point values.
     */
    floatVector3Value: GLKit._GLKVector3
    /**
     * The receiver’s value as a vector of four floating-point values.
     */
    floatVector4Value: GLKit._GLKVector4
    /**
     * The receiver’s value as a 
 matrix of floating-point values.
     */
    floatMatrix2Value: GLKit._GLKMatrix2
    /**
     * The receiver’s value as a 
 matrix of floating-point values.
     */
    floatMatrix3Value: GLKit._GLKMatrix3
    /**
     * The receiver’s value as a 
 matrix of floating-point values.
     */
    floatMatrix4Value: GLKit._GLKMatrix4
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKVector2);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKVector3);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKVector4);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKMatrix2);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKMatrix3);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     * @paramLabel name
     * @paramLabel float
     */
    constructor(name: Swift.String, float: GLKit._GLKMatrix4);
    /**
     * Initializes a new uniform object that holds a reference to a texture.
     */
    constructor();
}