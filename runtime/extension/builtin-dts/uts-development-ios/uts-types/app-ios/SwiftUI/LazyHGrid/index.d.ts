import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A container view that arranges its child views in a grid that
 
grows horizontally, creating items only as needed.
 */
export class LazyHGrid<Content>{
    /**
     * Creates a grid that grows horizontally.
     * @paramLabel rows
     * @paramLabel alignment
     * @paramLabel spacing
     * @paramLabel pinnedViews
     * @paramLabel content
     */
    constructor<Content>(rows: SwiftUI.GridItem[], alignment: SwiftUI.VerticalAlignment, spacing: CoreGraphics.CGFloat, pinnedViews: SwiftUI.PinnedScrollableViews, content: (param0: void)=> Content);
}