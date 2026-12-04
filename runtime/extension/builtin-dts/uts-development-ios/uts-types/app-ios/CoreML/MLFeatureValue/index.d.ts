export * from "./ImageOption"

import * as ObjectiveC from 'ObjectiveC';
import * as ImageIO from 'ImageIO';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * A generic wrapper around an underlying value and the value’s type.
 */
export class MLFeatureValue extends ObjectiveC.NSObject{
    /**
     * The type of the feature value.
     */
    type: CoreML.MLFeatureType
    /**
     * A Boolean value that indicates whether the feature value is undefined or missing.
     */
    isUndefined: Swift.Bool
    /**
     * The underlying integer of the feature value.
     */
    int64Value: Swift.Int64
    /**
     * The underlying double of the feature value.
     */
    doubleValue: Swift.Double
    /**
     * The underlying string of the feature value.
     */
    stringValue: Swift.String
    /**
     * The underlying multiarray of the feature value.
     */
    multiArrayValue: CoreML.MLMultiArray
    /**
     * The underlying dictionary of the feature value.
     */
    dictionaryValue: 
    /**
     * The underlying image of the feature value as a pixel buffer.
     */
    imageBufferValue: CoreVideo.CVBuffer
    /**
     * The underlying sequence of the feature value.
     */
    sequenceValue: CoreML.MLSequence
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel int64
     */
    constructor(int64: Swift.Int64);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel double
     */
    constructor(double: Swift.Double);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel multiArray
     */
    constructor(multiArray: CoreML.MLMultiArray);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel pixelBuffer
     */
    constructor(pixelBuffer: CoreVideo.CVBuffer);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel sequence
     */
    constructor(sequence: CoreML.MLSequence);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel undefined
     */
    constructor(_undefined: CoreML.MLFeatureType);
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Returns a Boolean value that indicates whether a feature value is equal to another.
     * @paramLabel to
     */
    isEqual(to: CoreML.MLFeatureValue): Swift.Bool;
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     */
    constructor();
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel imageAt
     * @paramLabel pixelsWide
     * @paramLabel pixelsHigh
     * @paramLabel pixelFormatType
     * @paramLabel options
     */
    constructor(imageAt: Foundation.URL, pixelsWide: Swift.Int, pixelsHigh: Swift.Int, pixelFormatType: Swift.UInt32, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel imageAt
     * @paramLabel constraint
     * @paramLabel options
     */
    constructor(imageAt: Foundation.URL, constraint: CoreML.MLImageConstraint, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel cgImage
     * @paramLabel pixelsWide
     * @paramLabel pixelsHigh
     * @paramLabel pixelFormatType
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, pixelsWide: Swift.Int, pixelsHigh: Swift.Int, pixelFormatType: Swift.UInt32, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel cgImage
     * @paramLabel constraint
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, constraint: CoreML.MLImageConstraint, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel imageAt
     * @paramLabel orientation
     * @paramLabel pixelsWide
     * @paramLabel pixelsHigh
     * @paramLabel pixelFormatType
     * @paramLabel options
     */
    constructor(imageAt: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, pixelsWide: Swift.Int, pixelsHigh: Swift.Int, pixelFormatType: Swift.UInt32, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel imageAt
     * @paramLabel orientation
     * @paramLabel constraint
     * @paramLabel options
     */
    constructor(imageAt: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, constraint: CoreML.MLImageConstraint, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel cgImage
     * @paramLabel orientation
     * @paramLabel pixelsWide
     * @paramLabel pixelsHigh
     * @paramLabel pixelFormatType
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, pixelsWide: Swift.Int, pixelsHigh: Swift.Int, pixelFormatType: Swift.UInt32, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel cgImage
     * @paramLabel orientation
     * @paramLabel constraint
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, constraint: CoreML.MLImageConstraint, options: );
    /**
     * Creates a feature value that contains an image defined by an image URL, an orientation, and a constraint.
     * @paramLabel shapedArray
     */
    constructor<Scalar>(shapedArray: CoreML.MLShapedArray<Scalar>);
    /**
     * @paramLabel of
     */
    shapedArrayValue<Scalar>(of: Scalar): CoreML.MLShapedArray<Scalar>;
}