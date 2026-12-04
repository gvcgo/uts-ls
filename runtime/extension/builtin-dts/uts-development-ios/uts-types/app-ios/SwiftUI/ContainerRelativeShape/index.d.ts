import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A shape that is replaced by an inset version of the current
 
container shape. If no container shape was defined, is replaced by
 
a rectangle.
 */
export class ContainerRelativeShape{
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    constructor();
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset(by: CoreGraphics.CGFloat): some;
}