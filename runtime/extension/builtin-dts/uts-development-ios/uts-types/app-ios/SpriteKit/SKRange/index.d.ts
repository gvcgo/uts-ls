import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SpriteKit from 'SpriteKit';

/**
 * A definition of a range of floating-point values. 
 */
export class SKRange extends ObjectiveC.NSObject{
    /**
     * Initializes a new range object.
     * @paramLabel lowerLimit
     * @paramLabel upperLimit
     */
    constructor(lowerLimit: CoreGraphics.CGFloat, upperLimit: CoreGraphics.CGFloat);
    /**
     * Initializes a new range object.
     * @paramLabel lowerLimit
     */
    constructor(lowerLimit: CoreGraphics.CGFloat);
    /**
     * Initializes a new range object.
     * @paramLabel upperLimit
     */
    constructor(upperLimit: CoreGraphics.CGFloat);
    /**
     * Initializes a new range object.
     * @paramLabel constantValue
     */
    constructor(constantValue: CoreGraphics.CGFloat);
    /**
     * Initializes a new range object.
     * @paramLabel value
     * @paramLabel variance
     */
    constructor(value: CoreGraphics.CGFloat, variance: CoreGraphics.CGFloat);
    /**
     * Creates and initializes a new range object that encompasses all possible values.
     */
    static withNoLimits(): SKRange;
    /**
     * The minimum possible value.
     */
    lowerLimit: CoreGraphics.CGFloat
    /**
     * The maximum possible value.
     */
    upperLimit: CoreGraphics.CGFloat
    /**
     * Initializes a new range object.
     */
    constructor();
}