import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UICellAccessory{
    /**
     * Configuration options for a label accessory.
     */
    export class LabelOptions{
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
         * The font for the label. 
         */
        font: UIKit.UIFont
        /**
         * A Boolean value that determines whether the label automatically adjusts its font according to the content size category.
         */
        adjustsFontForContentSizeCategory: Swift.Bool
        /**
         * Creates a label accessory options structure.
         * @paramLabel isHidden
         * @paramLabel reservedLayoutWidth
         * @paramLabel tintColor
         * @paramLabel font
         * @paramLabel adjustsFontForContentSizeCategory
         */
        constructor(isHidden: Swift.Bool, reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension, tintColor: UIKit.UIColor, font: UIKit.UIFont, adjustsFontForContentSizeCategory: Swift.Bool);
    }
}