import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A view that arranges its children in a line that grows vertically,
 
creating items only as needed.
 */
export class LazyVStack<Content>{
    /**
     * Creates a lazy vertical stack view with the given spacing,
 
vertical alignment, pinning behavior, and content.
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel pinnedViews
     * @paramLabel content
     */
    constructor<Content>(alignment: SwiftUI.HorizontalAlignment, spacing: CoreGraphics.CGFloat, pinnedViews: SwiftUI.PinnedScrollableViews, content: (param0: void)=> Content);
}