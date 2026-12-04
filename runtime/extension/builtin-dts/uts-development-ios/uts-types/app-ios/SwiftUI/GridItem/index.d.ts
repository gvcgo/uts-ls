export * from "./Size"

import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A description of a row or a column in a lazy grid.
 */
export class GridItem{
    /**
     * The size of the item, which is the width of a column item or the
 
height of a row item.
     */
    size: SwiftUI.GridItem.Size
    /**
     * The spacing to the next item.
     */
    spacing: CoreGraphics.CGFloat
    /**
     * The alignment to use when placing each view.
     */
    alignment: SwiftUI.Alignment
    /**
     * Creates a grid item with the specified size, spacing, and alignment.
     * @paramLabel _
     * @paramLabel spacing
     * @paramLabel alignment
     */
    constructor(param1: SwiftUI.GridItem.Size, spacing: CoreGraphics.CGFloat, alignment: SwiftUI.Alignment);
}