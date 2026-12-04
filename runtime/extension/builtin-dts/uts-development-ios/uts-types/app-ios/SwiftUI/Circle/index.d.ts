import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

/**
 * A circle centered on the frame of the view containing it.
 */
export class Circle{
    /**
     * Describes this shape as a path within a rectangular frame of reference.
     * @paramLabel in
     */
    path(_in: CoreFoundation.CGRect): SwiftUI.Path;
    /**
     * Creates a new circle shape.
     */
    constructor();
    /**
     * Returns the size of the view that will render the shape, given
 
a proposed size.
     * @paramLabel _
     */
    sizeThatFits(param1: SwiftUI.ProposedViewSize): CoreFoundation.CGSize;
    /**
     * Returns 
 inset by 
.
     * @paramLabel by
     */
    inset(by: CoreGraphics.CGFloat): some;
}