import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIControl{
    /**
     * Constants describing the state of a control.
     */
    export class State{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The normal, or default state of a control—that is, enabled but neither selected nor highlighted.
         */
        static normal: UIKit.UIControl.State
        /**
         * Highlighted state of a control. 
         */
        static highlighted: UIKit.UIControl.State
        /**
         * Disabled state of a control. 
         */
        static disabled: UIKit.UIControl.State
        /**
         * Selected state of a control. 
         */
        static selected: UIKit.UIControl.State
        /**
         * Focused state of a control. 
         */
        static focused: UIKit.UIControl.State
        /**
         * Additional control-state flags available for application use.
         */
        static application: UIKit.UIControl.State
        /**
         * Control-state flags reserved for internal framework use.
         */
        static reserved: UIKit.UIControl.State
    }
}