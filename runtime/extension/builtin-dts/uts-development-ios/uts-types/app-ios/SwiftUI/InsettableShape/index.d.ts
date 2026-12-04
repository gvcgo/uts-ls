import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';
import * as Self from 'Self';

export interface InsettableShape<InsettableShape, Self.InsetShape> extends Shape, View, Animatable{
    /**
     * @paramLabel by
     */
    inset<InsettableShape>(by: CoreGraphics.CGFloat): Self.InsetShape;
    /**
     * @paramLabel _
     * @paramLabel style
     * @paramLabel antialiased
     */
    strokeBorder<InsettableShape, S>(param1: S, style: SwiftUI.StrokeStyle, antialiased: Swift.Bool): some;
    /**
     * @paramLabel style
     * @paramLabel antialiased
     */
    strokeBorder<InsettableShape>(style: SwiftUI.StrokeStyle, antialiased: Swift.Bool): some;
    /**
     * @paramLabel _
     * @paramLabel lineWidth
     * @paramLabel antialiased
     */
    strokeBorder<InsettableShape, S>(param1: S, lineWidth: CoreGraphics.CGFloat, antialiased: Swift.Bool): some;
    /**
     * @paramLabel lineWidth
     * @paramLabel antialiased
     */
    strokeBorder<InsettableShape>(lineWidth: CoreGraphics.CGFloat, antialiased: Swift.Bool): some;
}