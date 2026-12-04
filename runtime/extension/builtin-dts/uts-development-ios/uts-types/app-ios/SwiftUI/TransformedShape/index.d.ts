import * as Content from 'Content';
import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A shape with an affine transform applied to it.
 */
export class TransformedShape<Content>{
    shape: Content
    transform: CoreFoundation.CGAffineTransform
    /**
     * @paramLabel shape
     * @paramLabel transform
     */
    constructor<Content>(shape: Content, transform: CoreFoundation.CGAffineTransform);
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
    animatableData: Content.AnimatableData
}