import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class ShadowStyle{
    /**
     * @paramLabel color
     * @paramLabel radius
     * @paramLabel x
     * @paramLabel y
     */
    static drop(color: SwiftUI.Color, radius: CoreGraphics.CGFloat, x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): SwiftUI.ShadowStyle;
    /**
     * @paramLabel color
     * @paramLabel radius
     * @paramLabel x
     * @paramLabel y
     */
    static inner(color: SwiftUI.Color, radius: CoreGraphics.CGFloat, x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat): SwiftUI.ShadowStyle;
}