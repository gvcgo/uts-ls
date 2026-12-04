import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that arranges its subviews in a horizontal line.
 */
export class HStack<Content>{
    /**
     * Creates a horizontal stack with the given spacing and vertical alignment.
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.VerticalAlignment, spacing: CoreGraphics.CGFloat, content: (param0: void)=> Content);
}