import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * The inset distances for views, taking the user interface layout direction into account.
 */
export class NSDirectionalEdgeInsets{
    /**
     * Creates a directional edge insets structure by decoding from the specified decoder.
     */
    constructor();
    /**
     * Creates a directional edge insets structure by decoding from the specified decoder.
     * @paramLabel top
     * @paramLabel leading
     * @paramLabel bottom
     * @paramLabel trailing
     */
    constructor(top: CoreGraphics.CGFloat, leading: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat, trailing: CoreGraphics.CGFloat);
    /**
     * Creates a directional edge insets structure by decoding from the specified decoder.
     * @paramLabel top
     * @paramLabel leading
     * @paramLabel bottom
     * @paramLabel trailing
     */
    constructor(top: CoreGraphics.CGFloat, leading: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat, trailing: CoreGraphics.CGFloat);
    static zero: UIKit.NSDirectionalEdgeInsets
    /**
     * Creates a directional edge insets structure by decoding from the specified decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the directional edge insets structure into the specified encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}