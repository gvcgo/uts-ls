import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that arranges its subviews in a vertical line.
 */
export class VStack<Content>{
    /**
     * Creates an instance with the given spacing and horizontal alignment.
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.HorizontalAlignment, spacing: CoreGraphics.CGFloat, content: (param0: void)=> Content);
}