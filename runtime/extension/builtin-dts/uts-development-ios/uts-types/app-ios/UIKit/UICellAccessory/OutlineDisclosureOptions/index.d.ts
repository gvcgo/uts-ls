export * from "./Style"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICellAccessory{
    /**
     * Configuration options for an outline disclosure.
     */
    export class OutlineDisclosureOptions{
        /**
         * The style of the outline disclosure accessory.
         */
        style: UIKit.UICellAccessory.OutlineDisclosureOptions.Style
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
         * Creates an outline disclosure options structure.
         * @paramLabel style
         * @paramLabel isHidden
         * @paramLabel reservedLayoutWidth
         * @paramLabel tintColor
         */
        constructor(style: UIKit.UICellAccessory.OutlineDisclosureOptions.Style, isHidden: Swift.Bool, reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension, tintColor: UIKit.UIColor);
    }
}