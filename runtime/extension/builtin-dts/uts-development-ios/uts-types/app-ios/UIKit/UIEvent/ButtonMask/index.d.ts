import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIEvent{
    /**
     * Constants that indicate which input-device buttons are pressed.
     */
    export class ButtonMask{
        /**
         * Creates a button mask with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * A constant that represents the primary button on the input device.
         */
        static primary: UIKit.UIEvent.ButtonMask
        /**
         * A constant that represents the secondary button on the input device.
         */
        static secondary: UIKit.UIEvent.ButtonMask
        /**
         * Creates a button mask from the specified button index.
         * @paramLabel _
         */
        static button(param1: Swift.Int): UIKit.UIEvent.ButtonMask;
    }
}