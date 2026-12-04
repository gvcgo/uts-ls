import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * The range of motion for attached objects.
 */
export class UIFloatRange{
    /**
     * Creates a new instance by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel minimum
     * @paramLabel maximum
     */
    constructor(minimum: CoreGraphics.CGFloat, maximum: CoreGraphics.CGFloat);
    /**
     * A range whose minimum and maximum are both 
. 
     */
    static zero: UIKit.UIFloatRange
    /**
     * A range whose range is minus infinity to infinity.
     */
    static infinite: UIKit.UIFloatRange
    /**
     * Returns a Boolean indicating whether the specified float range is infinitely large.
     */
    isInfinite: Swift.Bool
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel minimum
     * @paramLabel maximum
     */
    constructor(minimum: CoreGraphics.CGFloat, maximum: CoreGraphics.CGFloat);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}