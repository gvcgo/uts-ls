import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A dynamic item that comprises multiple other dynamic items.  
 */
export class UIDynamicItemGroup extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a group containing the specified items.
     * @paramLabel items
     */
    constructor(items: UIKit.UIDynamicItem[]);
    /**
     * The dynamic items in the group.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * Initializes and returns a group containing the specified items.
     */
    constructor();
}