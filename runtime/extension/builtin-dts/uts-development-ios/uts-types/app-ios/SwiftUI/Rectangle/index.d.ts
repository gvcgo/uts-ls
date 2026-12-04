import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A rectangular shape aligned inside the frame of the view containing it.
 */
export class Rectangle{
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * Creates a new rectangle shape.
     */
    constructor();
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset(by: CoreGraphics.CGFloat): some;
}