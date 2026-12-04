import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An encapsulation of information about an unwind segue.
 */
export class UIStoryboardUnwindSegueSource extends ObjectiveC.NSObject{
    /**
     * The view controller being dismissed by the unwind segue.
     */
    source: UIKit.UIViewController
    /**
     * The action method associated with the unwind segue.
     */
    unwindAction: ObjectiveC.Selector
    /**
     * The object that performed the unwind action.
     */
    sender: any
}