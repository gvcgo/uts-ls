import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A layout object that manages the layout-related attributes for a given item in a collection view.
 */
export class UICollectionViewLayoutAttributes extends ObjectiveC.NSObject{
    /**
     * The frame rectangle of the item.
     */
    frame: CoreFoundation.CGRect
    /**
     * The center point of the item.
     */
    center: CoreFoundation.CGPoint
    /**
     * The size of the item.
     */
    size: CoreFoundation.CGSize
    /**
     * The 3D transform of the item.
     */
    transform3D: QuartzCore.CATransform3D
    /**
     * The bounds of the item.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The affine transform of the item.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The transparency of the item.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * Specifies the item’s position on the z axis.
     */
    zIndex: Swift.Int
    /**
     * Determines whether the item is currently displayed.
     */
    isHidden: Swift.Bool
    /**
     * The index path of the item in the collection view. 
     */
    indexPath: Foundation.IndexPath
    /**
     * The type of the item. 
     */
    representedElementCategory: UIKit.UICollectionView.ElementCategory
    /**
     * The layout-specific identifier for the target view. 
     */
    representedElementKind: Swift.String
    /**
     * Creates and returns a layout attributes object that represents the specified decoration view.
     * @paramLabel forCellWith
     */
    constructor(forCellWith: Foundation.IndexPath);
    /**
     * Creates and returns a layout attributes object that represents the specified decoration view.
     * @paramLabel forSupplementaryViewOfKind
     * @paramLabel with
     */
    constructor(forSupplementaryViewOfKind: Swift.String, _with: Foundation.IndexPath);
    /**
     * Creates and returns a layout attributes object that represents the specified decoration view.
     * @paramLabel forDecorationViewOfKind
     * @paramLabel with
     */
    constructor(forDecorationViewOfKind: Swift.String, _with: Foundation.IndexPath);
    /**
     * Creates and returns a layout attributes object that represents the specified decoration view.
     */
    constructor();
}