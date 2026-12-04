import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UITableViewCell{
    /**
     * Constants used to determine the new state of a cell as it transitions between states.
     */
    export class StateMask{
        /**
         * Creates a state mask with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The state of a table view cell when the table view is in editing mode.
         */
        static showingEditControl: UIKit.UITableViewCell.StateMask
        /**
         * The state of a table view cell that shows a button requesting confirmation of a delete gesture.
         */
        static showingDeleteConfirmation: UIKit.UITableViewCell.StateMask
    }
}