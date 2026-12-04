export * from "./Performer"
export * from "./ProgressMode"
export * from "./Action"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A proposed configuration for the behavior of a text drop interaction.
 */
export class UITextDropProposal extends UIKit.UIDropProposal{
    /**
     * A text drop action style that specifies how the text view receives dropped items.
     */
    dropAction: UIKit.UITextDropProposal.Action
    /**
     * A mode that specifies how the text view indicates progress to the user when loading dropped items.
     */
    dropProgressMode: UIKit.UITextDropProposal.ProgressMode
    /**
     * A Boolean value that determines whether the text view can use fast inline dropping when the source and destination are in the same text view.
     */
    useFastSameViewOperations: Swift.Bool
    /**
     * The performer that is responsible for handling the drop operation.
     */
    dropPerformer: UIKit.UITextDropProposal.Performer
    /**
     * @paramLabel operation
     */
    constructor(operation: UIKit.UIDropOperation);
}