import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A container view that arranges its child views in a grid that
 
grows vertically, creating items only as needed.
 */
export class LazyVGrid<Content>{
    /**
     * Creates a grid that grows vertically.
     * @paramLabel columns
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel pinnedViews
     * @paramLabel content
     */
    constructor<Content>(columns: SwiftUI.GridItem[], alignment: SwiftUI.HorizontalAlignment, spacing: CoreGraphics.CGFloat, pinnedViews: SwiftUI.PinnedScrollableViews, content: (param0: void)=> Content);
}