import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A shape with a rotation transform applied to it.
 */
export class RotatedShape<Content>{
    shape: Content
    angle: SwiftUI.Angle
    anchor: SwiftUI.UnitPoint
    /**
     * @paramLabel shape
     * @paramLabel angle
     * @paramLabel anchor
     */
    constructor<Content>(shape: Content, angle: SwiftUI.Angle, anchor: SwiftUI.UnitPoint);
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path<Content>(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * An indication of how to style a shape.
     */
    static role: SwiftUI.ShapeRole
    /**
     * The data to animate.
     */
    animatableData: SwiftUI.AnimatablePair<Content.AnimatableData, SwiftUI.AnimatablePair>
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset<Content>(by: CoreGraphics.CGFloat): SwiftUI.RotatedShape<Content.InsetShape>;
}