import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An item that’s currently visible within the bounds of a section.
 */
export interface NSCollectionLayoutVisibleItem<NSCollectionLayoutVisibleItem> extends UIDynamicItem, NSObjectProtocol{
    /**
     * The transparency of the item.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * The vertical stacking order of the item in relation to other items in the section.
     */
    zIndex: Swift.Int
    /**
     * A Boolean value that determines whether the item is hidden.
     */
    isHidden: Swift.Bool
    /**
     * The center point of the item's frame rectangle.
     */
    center: CoreFoundation.CGPoint
    /**
     * The transform applied to the item, relative to the center of its bounds.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The 3D transform applied to the item.
     */
    transform3D: QuartzCore.CATransform3D
    /**
     * The name of the item.
     */
    name: Swift.String
    /**
     * The index path of the item.
     */
    indexPath: Foundation.IndexPath
    /**
     * The frame rectangle, which describes the item's location and size in its section's coordinate system.
     */
    frame: CoreFoundation.CGRect
    /**
     * The bounds rectangle, which describes the item's location and size in its own coordinate system.
     */
    bounds: CoreFoundation.CGRect
    /**
     * A category that identifies the item, such as decoration or supplementary view.
     */
    representedElementCategory: UIKit.UICollectionView.ElementCategory
    /**
     * A string that identifies the type of item.
     */
    representedElementKind: Swift.String
}