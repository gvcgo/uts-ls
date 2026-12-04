import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view that defines the behavior for all cells and supplementary views presented by a collection view.
 */
export class UICollectionReusableView extends UIKit.UIView{
    /**
     * A string that identifies the purpose of the view. 
     */
    reuseIdentifier: Swift.String
    /**
     * Performs any clean up necessary to prepare the view for use again. 
     */
    prepareForReuse(): void;
    /**
     * Applies the specified layout attributes to the view. 
     * @paramLabel _
     */
    apply(param1: UIKit.UICollectionViewLayoutAttributes): void;
    /**
     * Tells your view that the layout object of the collection view is about to change. 
     * @paramLabel from
     * @paramLabel to
     */
    willTransition(from: UIKit.UICollectionViewLayout, to: UIKit.UICollectionViewLayout): void;
    /**
     * Tells your view that the layout object of the collection view changed.
     * @paramLabel from
     * @paramLabel to
     */
    didTransition(from: UIKit.UICollectionViewLayout, to: UIKit.UICollectionViewLayout): void;
    /**
     * Gives the cell a chance to modify the attributes provided by the layout object.
     * @paramLabel _
     */
    preferredLayoutAttributesFitting(param1: UIKit.UICollectionViewLayoutAttributes): UIKit.UICollectionViewLayoutAttributes;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}