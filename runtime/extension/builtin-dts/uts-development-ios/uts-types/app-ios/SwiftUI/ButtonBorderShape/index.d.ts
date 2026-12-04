import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A shape that is used to draw a button’s border.
 */
export class ButtonBorderShape{
    /**
     * A shape that defers to the system to determine an appropriate shape
 
for the given context and platform.
     */
    static automatic: SwiftUI.ButtonBorderShape
    /**
     * A capsule shape.
     */
    static capsule: SwiftUI.ButtonBorderShape
    /**
     * A rounded rectangle shape.
     */
    static roundedRectangle: SwiftUI.ButtonBorderShape
    /**
     * A rounded rectangle shape.
     * @paramLabel radius
     */
    static roundedRectangle(radius: CoreGraphics.CGFloat): SwiftUI.ButtonBorderShape;
}