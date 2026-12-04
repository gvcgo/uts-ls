import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A shape with a translation offset transform applied to it.
 */
export class OffsetShape<Content>{
    shape: Content
    offset: CoreFoundation.CGSize
    /**
     * @paramLabel shape
     * @paramLabel offset
     */
    constructor<Content>(shape: Content, offset: CoreFoundation.CGSize);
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
    inset<Content>(by: CoreGraphics.CGFloat): SwiftUI.OffsetShape<Content.InsetShape>;
}