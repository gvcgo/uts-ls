import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A capsule shape aligned inside the frame of the view containing it.
 */
export class Capsule{
    style: SwiftUI.RoundedCornerStyle
    /**
     * Creates a new capsule shape.
     * @paramLabel style
     */
    constructor(style: SwiftUI.RoundedCornerStyle);
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset(by: CoreGraphics.CGFloat): some;
}