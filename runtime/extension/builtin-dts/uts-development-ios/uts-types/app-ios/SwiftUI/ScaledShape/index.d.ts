import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A shape with a scale transform applied to it.
 */
export class ScaledShape<Content>{
    shape: Content
    scale: CoreFoundation.CGSize
    anchor: SwiftUI.UnitPoint
    /**
     * @paramLabel shape
     * @paramLabel scale
     * @paramLabel anchor
     */
    constructor<Content>(shape: Content, scale: CoreFoundation.CGSize, anchor: SwiftUI.UnitPoint);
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
}