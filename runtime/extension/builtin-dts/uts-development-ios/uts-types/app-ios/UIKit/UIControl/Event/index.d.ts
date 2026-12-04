import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIControl{
    /**
     * Constants describing the types of events possible for controls.
     */
    export class Event{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A touch-down event in the control.
         */
        static touchDown: UIKit.UIControl.Event
        /**
         * A repeated touch-down event in the control; for this event the value of the UITouch 
 method is greater than one.
         */
        static touchDownRepeat: UIKit.UIControl.Event
        /**
         * An event where a finger is dragged inside the bounds of the control.
         */
        static touchDragInside: UIKit.UIControl.Event
        /**
         * An event where a finger is dragged just outside the bounds of the control. 
         */
        static touchDragOutside: UIKit.UIControl.Event
        /**
         * An event where a finger is dragged into the bounds of the control.
         */
        static touchDragEnter: UIKit.UIControl.Event
        /**
         * An event where a finger is dragged from within a control to outside its bounds.
         */
        static touchDragExit: UIKit.UIControl.Event
        /**
         * A touch-up event in the control where the finger is inside the bounds of the control. 
         */
        static touchUpInside: UIKit.UIControl.Event
        /**
         * A touch-up event in the control where the finger is outside the bounds of the control. 
         */
        static touchUpOutside: UIKit.UIControl.Event
        /**
         * A system event canceling the current touches for the control.
         */
        static touchCancel: UIKit.UIControl.Event
        /**
         * A touch dragging or otherwise manipulating a control, causing it to emit a series of different values.
         */
        static valueChanged: UIKit.UIControl.Event
        /**
         * A semantic action triggered by buttons.
         */
        static primaryActionTriggered: UIKit.UIControl.Event
        /**
         * A menu action has triggered prior to the menu being presented.
         */
        static menuActionTriggered: UIKit.UIControl.Event
        /**
         * A touch initiating an editing session in a 
 object by entering its bounds.
         */
        static editingDidBegin: UIKit.UIControl.Event
        /**
         * A touch making an editing change in a 
 object.
         */
        static editingChanged: UIKit.UIControl.Event
        /**
         * A touch ending an editing session in a 
 object by leaving its bounds.
         */
        static editingDidEnd: UIKit.UIControl.Event
        /**
         * A touch ending an editing session in a 
 object.
         */
        static editingDidEndOnExit: UIKit.UIControl.Event
        /**
         * All touch events.
         */
        static allTouchEvents: UIKit.UIControl.Event
        /**
         * All editing touches for 
 objects.
         */
        static allEditingEvents: UIKit.UIControl.Event
        /**
         * A range of control-event values available for application use.
         */
        static applicationReserved: UIKit.UIControl.Event
        /**
         * A range of control-event values reserved for internal framework use.
         */
        static systemReserved: UIKit.UIControl.Event
        /**
         * All events, including system events.
         */
        static allEvents: UIKit.UIControl.Event
    }
}