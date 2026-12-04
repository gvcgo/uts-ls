import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A container for coordinate values, direction vectors, matrices, and other non-scalar values, typically used in Core Image for filter parameters.
 */
export class CIVector extends ObjectiveC.NSObject{
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel values
     * @paramLabel count
     */
    constructor(values: Swift.UnsafePointer<CoreGraphics.CGFloat>, count: Swift.Int);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel x
     */
    constructor(x: CoreGraphics.CGFloat);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    constructor(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel w
     */
    constructor(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat, w: CoreGraphics.CGFloat);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel cgPoint
     */
    constructor(cgPoint: CoreFoundation.CGPoint);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel cgRect
     */
    constructor(cgRect: CoreFoundation.CGRect);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel cgAffineTransform
     */
    constructor(cgAffineTransform: CoreFoundation.CGAffineTransform);
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Returns a value from a specific position in the vector.
     * @paramLabel at
     */
    value(at: Swift.Int): CoreGraphics.CGFloat;
    /**
     * The number of items in the vector.
     */
    count: Swift.Int
    /**
     * The value located in the first position in the vector.
     */
    x: CoreGraphics.CGFloat
    /**
     * The value located in the second position in the vector.
     */
    y: CoreGraphics.CGFloat
    /**
     * The value located in the third position in the vector.
     */
    z: CoreGraphics.CGFloat
    /**
     * The value located in the fourth position in the vector.
     */
    w: CoreGraphics.CGFloat
    /**
     * The values in the vector as a Core Graphics point structure.
     */
    cgPointValue: CoreFoundation.CGPoint
    /**
     * The values in the vector as a Core Graphics rectangle structure.
     */
    cgRectValue: CoreFoundation.CGRect
    /**
     * The values in the vector represented as an affine transform.
     */
    cgAffineTransformValue: CoreFoundation.CGAffineTransform
    /**
     * The string representation of the vector.
     */
    stringRepresentation: Swift.String
    /**
     * Initializes a vector that is initialized with values provided by a 
 structure.
     */
    constructor();
}