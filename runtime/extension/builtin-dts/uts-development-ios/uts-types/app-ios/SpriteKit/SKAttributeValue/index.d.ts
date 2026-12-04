import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A container for dynamic shader data associated with a node.
 */
export class SKAttributeValue extends ObjectiveC.NSObject{
    /**
     * Creates and initializes a new attribute value object that holds a vector of four floating point numbers.
     * @paramLabel float
     */
    constructor(float: Swift.Float);
    /**
     * Creates and initializes a new attribute value object that holds a vector of four floating point numbers.
     * @paramLabel vectorFloat2
     */
    constructor(vectorFloat2: Swift.SIMD2<Swift.Float>);
    /**
     * Creates and initializes a new attribute value object that holds a vector of four floating point numbers.
     * @paramLabel vectorFloat3
     */
    constructor(vectorFloat3: Swift.SIMD3<Swift.Float>);
    /**
     * Creates and initializes a new attribute value object that holds a vector of four floating point numbers.
     * @paramLabel vectorFloat4
     */
    constructor(vectorFloat4: Swift.SIMD4<Swift.Float>);
    /**
     * Creates and initializes a new attribute value object that holds a vector of four floating point numbers.
     */
    constructor();
    /**
     * The receiver’s floating point value.
     */
    floatValue: Swift.Float
    /**
     * The receiver’s value as a vector of two floating-point numbers. 
     */
    vectorFloat2Value: Swift.SIMD2<Swift.Float>
    /**
     * The receiver’s value as a vector of three floating point numbers. 
     */
    vectorFloat3Value: Swift.SIMD3<Swift.Float>
    /**
     * The receiver’s value as a vector of four floating point numbers. 
     */
    vectorFloat4Value: Swift.SIMD4<Swift.Float>
}