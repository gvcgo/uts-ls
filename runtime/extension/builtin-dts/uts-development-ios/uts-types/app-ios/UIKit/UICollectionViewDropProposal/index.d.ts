export * from "./Intent"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * Your proposed solution for handling a drop in a collection view.
 */
export class UICollectionViewDropProposal extends UIKit.UIDropProposal{
    /**
     * Creates a drop proposal object that specifies how to incorporate the dropped content.  
     * @paramLabel operation
     * @paramLabel intent
     */
    constructor(operation: UIKit.UIDropOperation, intent: UIKit.UICollectionViewDropProposal.Intent);
    /**
     * The option to use when incorporating the dropped items into your content.
     */
    intent: UIKit.UICollectionViewDropProposal.Intent
    /**
     * Creates a drop proposal object that specifies how to incorporate the dropped content.  
     * @paramLabel operation
     */
    constructor(operation: UIKit.UIDropOperation);
}