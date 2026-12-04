import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A rectangular shape with rounded corners, aligned inside the frame of the
 
view containing it.
 */
export class RoundedRectangle{
    /**
     * The width and height of the rounded rectangle’s corners.
     */
    cornerSize: CoreFoundation.CGSize
    /**
     * The style of corners drawn by the rounded rectangle.
     */
    style: SwiftUI.RoundedCornerStyle
    /**
     * Creates a new rounded rectangle shape.
     * @paramLabel cornerSize
     * @paramLabel style
     */
    constructor(cornerSize: CoreFoundation.CGSize, style: SwiftUI.RoundedCornerStyle);
    /**
     * Creates a new rounded rectangle shape.
     * @paramLabel cornerRadius
     * @paramLabel style
     */
    constructor(cornerRadius: CoreGraphics.CGFloat, style: SwiftUI.RoundedCornerStyle);
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * The data to animate.
     */
    animatableData: SwiftUI.AnimatablePair<CoreGraphics.CGFloat, CoreGraphics.CGFloat>
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset(by: CoreGraphics.CGFloat): some;
}