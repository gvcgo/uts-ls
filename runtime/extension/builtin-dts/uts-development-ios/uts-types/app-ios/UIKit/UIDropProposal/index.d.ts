import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A configuration for the behavior of a drop interaction, required if a view accepts drop activities.
 */
export class UIDropProposal extends ObjectiveC.NSObject{
    /**
     * Initializes a new drop proposal with a drop operation type.
     * @paramLabel operation
     */
    constructor(operation: UIKit.UIDropOperation);
    /**
     * The drop operation that the drop interaction proposes to perform.
     */
    operation: UIKit.UIDropOperation
    /**
     * A Boolean value that proposes that the drop interaction define the drop location precisely, such as at a specific point within existing text.
     */
    isPrecise: Swift.Bool
    /**
     * A Boolean value that indicates that the drag item preview should be shown at its full, original size.
     */
    prefersFullSizePreview: Swift.Bool
}