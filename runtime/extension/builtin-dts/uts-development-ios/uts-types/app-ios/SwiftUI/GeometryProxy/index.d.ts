import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A proxy for access to the size and coordinate space (for anchor resolution)
 
of the container view.
 */
export class GeometryProxy{
    /**
     * The size of the container view.
     */
    size: CoreFoundation.CGSize
    /**
     * The safe area inset of the container view.
     */
    safeAreaInsets: SwiftUI.EdgeInsets
    /**
     * Returns the container view’s bounds rectangle, converted to a defined
 
coordinate space.
     * @paramLabel in
     */
    frame(_in: SwiftUI.CoordinateSpace): CoreFoundation.CGRect;
}