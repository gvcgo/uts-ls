import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An item used in a group with a custom layout arrangement.
 */
export class NSCollectionLayoutGroupCustomItem extends ObjectiveC.NSObject{
    /**
     * Creates a custom item with the specified frame and vertical stacking order in relation to other items in the group.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a custom item with the specified frame and vertical stacking order in relation to other items in the group.
     * @paramLabel frame
     * @paramLabel zIndex
     */
    constructor(frame: CoreFoundation.CGRect, zIndex: Swift.Int);
    /**
     * The frame of the custom item. 
     */
    frame: CoreFoundation.CGRect
    /**
     * The vertical stacking order of the custom item in relation to other items in the group.
     */
    zIndex: Swift.Int
}