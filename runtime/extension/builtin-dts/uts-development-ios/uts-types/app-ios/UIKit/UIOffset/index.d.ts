import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A structure that specifies an amount to offset a position.
 */
export class UIOffset{
    /**
     * Creates a new instance by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel horizontal
     * @paramLabel vertical
     */
    constructor(horizontal: CoreGraphics.CGFloat, vertical: CoreGraphics.CGFloat);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel horizontal
     * @paramLabel vertical
     */
    constructor(horizontal: CoreGraphics.CGFloat, vertical: CoreGraphics.CGFloat);
    /**
     * An offset structure with no offset in the horizontal and vertical directions.
     */
    static zero: UIKit.UIOffset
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