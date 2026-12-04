export * from "./SectionInsetReference"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A layout object that organizes items into a grid with optional header and footer views for each section.
 */
export class UICollectionViewFlowLayout extends UIKit.UICollectionViewLayout{
    /**
     * The minimum spacing to use between lines of items in the grid.
     */
    minimumLineSpacing: CoreGraphics.CGFloat
    /**
     * The minimum spacing to use between items in the same row.
     */
    minimumInteritemSpacing: CoreGraphics.CGFloat
    /**
     * The default size to use for cells. 
     */
    itemSize: CoreFoundation.CGSize
    /**
     * The estimated size of cells in the collection view.
     */
    estimatedItemSize: CoreFoundation.CGSize
    /**
     * The scroll direction of the grid. 
     */
    scrollDirection: UIKit.UICollectionView.ScrollDirection
    /**
     * The default sizes to use for section headers.
     */
    headerReferenceSize: CoreFoundation.CGSize
    /**
     * The default sizes to use for section footers.
     */
    footerReferenceSize: CoreFoundation.CGSize
    /**
     * The margins used to lay out content in a section.
     */
    sectionInset: UIKit.UIEdgeInsets
    /**
     * The boundary that section insets are defined in relation to.
     */
    sectionInsetReference: UIKit.UICollectionViewFlowLayout.SectionInsetReference
    /**
     * A Boolean value that indicates whether headers pin to the top of the collection view bounds during scrolling.
     */
    sectionHeadersPinToVisibleBounds: Swift.Bool
    /**
     * A Boolean value that indicates whether footers pin to the bottom of the collection view bounds during scrolling.
     */
    sectionFootersPinToVisibleBounds: Swift.Bool
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A placeholder size for self-sizing cells.
     */
    static automaticSize: CoreFoundation.CGSize
}