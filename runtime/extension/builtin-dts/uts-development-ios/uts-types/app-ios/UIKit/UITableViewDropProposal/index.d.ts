export * from "./Intent"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * Your proposed solution for handling a drop in a table view.
 */
export class UITableViewDropProposal extends UIKit.UIDropProposal{
    /**
     * Creates a drop proposal object that specifies how to incorporate the dropped content.
     * @paramLabel operation
     * @paramLabel intent
     */
    constructor(operation: UIKit.UIDropOperation, intent: UIKit.UITableViewDropProposal.Intent);
    /**
     * The option to use when incorporating dropped items into your content.
     */
    intent: UIKit.UITableViewDropProposal.Intent
    /**
     * Creates a drop proposal object that specifies how to incorporate the dropped content.
     * @paramLabel operation
     */
    constructor(operation: UIKit.UIDropOperation);
}