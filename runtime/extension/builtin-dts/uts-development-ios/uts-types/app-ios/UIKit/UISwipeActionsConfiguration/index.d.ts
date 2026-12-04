import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The set of actions to perform when swiping on rows of a table.
 */
export class UISwipeActionsConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a swipe action configuration object with the specified set of actions.
     * @paramLabel actions
     */
    constructor(actions: UIKit.UIContextualAction[]);
    /**
     * The swipe actions.
     */
    actions: UIKit.UIContextualAction[]
    /**
     * A Boolean value indicating whether a full swipe automatically performs the first action.
     */
    performsFirstActionWithFullSwipe: Swift.Bool
    /**
     * Creates a swipe action configuration object with the specified set of actions.
     */
    constructor();
}