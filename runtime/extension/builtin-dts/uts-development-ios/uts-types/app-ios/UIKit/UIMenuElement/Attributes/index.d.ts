import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIMenuElement{
    /**
     * Attributes that determine the style of the menu element.
     */
    export class Attributes{
        /**
         * Creates a menu-element attributes structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An attribute indicating the disabled style.
         */
        static disabled: UIKit.UIMenuElement.Attributes
        /**
         * An attribute indicating the destructive style.
         */
        static destructive: UIKit.UIMenuElement.Attributes
        /**
         * An attribute indicating the hidden style.
         */
        static hidden: UIKit.UIMenuElement.Attributes
        /**
         * An attribute indicating that the menu remains presented after firing the element’s action instead of dismissing.
         */
        static keepsMenuPresented: UIKit.UIMenuElement.Attributes
    }
}