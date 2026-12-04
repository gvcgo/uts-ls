import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A context object that stores information specific to a focus update in a collection view.
 */
export class UICollectionViewFocusUpdateContext extends UIKit.UIFocusUpdateContext{
    /**
     * The index path of the collection view cell that previously had the focus.
     */
    previouslyFocusedIndexPath: Foundation.IndexPath
    /**
     * The index path of the collection view cell that’s receiving the focus.
     */
    nextFocusedIndexPath: Foundation.IndexPath
    constructor();
}