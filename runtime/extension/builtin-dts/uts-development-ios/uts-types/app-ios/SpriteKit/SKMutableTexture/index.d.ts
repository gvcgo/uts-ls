import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A texture whose contents can be dynamically updated.
 */
export class SKMutableTexture extends SpriteKit.SKTexture{
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel size
     * @paramLabel pixelFormat
     */
    constructor(size: CoreFoundation.CGSize, pixelFormat: Swift.Int32);
    /**
     * Modifies the contents of a mutable texture.
     * @paramLabel _
     */
    modifyPixelData(param1: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void): void;
    /**
     * Modifies the contents of a mutable texture.
     */
    modifyPixelData(): [Swift.UnsafeMutableRawPointer, Swift.Int];
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel imageNamed
     */
    constructor(imageNamed: Swift.String);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel rect
     * @paramLabel in
     */
    constructor(rect: CoreFoundation.CGRect, _in: SpriteKit.SKTexture);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel vectorNoiseWithSmoothness
     * @paramLabel size
     */
    constructor(vectorNoiseWithSmoothness: CoreGraphics.CGFloat, size: CoreFoundation.CGSize);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel noiseWithSmoothness
     * @paramLabel size
     * @paramLabel grayscale
     */
    constructor(noiseWithSmoothness: CoreGraphics.CGFloat, size: CoreFoundation.CGSize, grayscale: Swift.Bool);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel cgImage
     */
    constructor(cgImage: CoreGraphics.CGImage);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel data
     * @paramLabel size
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel data
     * @paramLabel size
     * @paramLabel flipped
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize, flipped: Swift.Bool);
    /**
     * Initializes an empty texture with a specific size.
     * @paramLabel data
     * @paramLabel size
     * @paramLabel rowLength
     * @paramLabel alignment
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize, rowLength: Swift.UInt32, alignment: Swift.UInt32);
    /**
     * Initializes an empty texture with a specific size.
     */
    constructor();
}