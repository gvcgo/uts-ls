export * from "./Action"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * An object that describes a single change to make to an item in a collection view.
 */
export class UICollectionViewUpdateItem extends ObjectiveC.NSObject{
    /**
     * The index path of the item before the update.
     */
    indexPathBeforeUpdate: Foundation.IndexPath
    /**
     * The index path of the item after the update.
     */
    indexPathAfterUpdate: Foundation.IndexPath
    /**
     * The action being performed on the item.
     */
    updateAction: UIKit.UICollectionViewUpdateItem.Action
    constructor();
}