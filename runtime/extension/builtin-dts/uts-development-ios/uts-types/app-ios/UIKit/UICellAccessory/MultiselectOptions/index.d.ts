import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UICellAccessory{
    /**
     * Configuration options for a multiselect accessory.
     */
    export class MultiselectOptions{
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
         * The background color to apply to the accessory.
         */
        backgroundColor: UIKit.UIColor
        /**
         * Creates a multiselect accessory options structure.
         * @paramLabel isHidden
         * @paramLabel reservedLayoutWidth
         * @paramLabel tintColor
         * @paramLabel backgroundColor
         */
        constructor(isHidden: Swift.Bool, reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension, tintColor: UIKit.UIColor, backgroundColor: UIKit.UIColor);
    }
}