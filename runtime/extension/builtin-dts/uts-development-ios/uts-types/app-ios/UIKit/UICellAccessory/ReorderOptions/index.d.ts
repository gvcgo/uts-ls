import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UICellAccessory{
    /**
     * Configuration options for a reorder accessory.
     */
    export class ReorderOptions{
        /**
         * A Boolean value that determines whether the cell hides the accessory. 
         */
        isHidden: Swift.Bool
        /**
         * The layout width that the system reserves for the accessory, and then centers the accessory within. 
         */
        reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension
        /**
         * The tint color to apply to the accessory.
         */
        tintColor: UIKit.UIColor
        /**
         * A Boolean value that detemines whether a vertical separator displays before the accessory when it appears after another accessory.
         */
        showsVerticalSeparator: Swift.Bool
        /**
         * Creates a reorder accessory options structure.
         * @paramLabel isHidden
         * @paramLabel reservedLayoutWidth
         * @paramLabel tintColor
         * @paramLabel showsVerticalSeparator
         */
        constructor(isHidden: Swift.Bool, reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension, tintColor: UIKit.UIColor, showsVerticalSeparator: Swift.Bool);
    }
}