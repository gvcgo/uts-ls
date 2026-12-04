import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * The inset distances for views.
 */
export class UIEdgeInsets{
    /**
     * Creates an edge insets structure by decoding from the specified decoder.
     */
    constructor();
    /**
     * Creates an edge insets structure by decoding from the specified decoder.
     * @paramLabel top
     * @paramLabel left
     * @paramLabel bottom
     * @paramLabel right
     */
    constructor(top: CoreGraphics.CGFloat, left: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat, right: CoreGraphics.CGFloat);
    /**
     * Creates an edge insets structure by decoding from the specified decoder.
     * @paramLabel top
     * @paramLabel left
     * @paramLabel bottom
     * @paramLabel right
     */
    constructor(top: CoreGraphics.CGFloat, left: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat, right: CoreGraphics.CGFloat);
    /**
     * An edge insets struct whose top, left, bottom, and right fields are all set to 
.
     */
    static zero: UIKit.UIEdgeInsets
    /**
     * Creates an edge insets structure by decoding from the specified decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the edge insets structure into the specified encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}