import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that specializes in managing a collection view.
 */
export class UICollectionViewController extends UIKit.UIViewController{
    /**
     * Creates a collection view controller with the nib file in the specified bundle.
     * @paramLabel collectionViewLayout
     */
    constructor(collectionViewLayout: UIKit.UICollectionViewLayout);
    /**
     * Creates a collection view controller with the nib file in the specified bundle.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a collection view controller with the nib file in the specified bundle.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The collection view object managed by this view controller.
     */
    collectionView: UIKit.UICollectionView
    /**
     * A Boolean value indicating if the controller clears the selection when the collection view appears.
     */
    clearsSelectionOnViewWillAppear: Swift.Bool
    /**
     * A Boolean that indicates whether the collection view controller coordinates with a navigation controller for transitions. 
     */
    useLayoutToLayoutNavigationTransitions: Swift.Bool
    /**
     * The layout object used to initialize the collection view controller.
     */
    collectionViewLayout: UIKit.UICollectionViewLayout
    /**
     * A Boolean value indicating whether the collection view controller installs a standard gesture recognizer to drive the reordering process.
     */
    installsStandardGestureForInteractiveMovement: Swift.Bool
    /**
     * Creates a collection view controller with the nib file in the specified bundle.
     */
    constructor();
}