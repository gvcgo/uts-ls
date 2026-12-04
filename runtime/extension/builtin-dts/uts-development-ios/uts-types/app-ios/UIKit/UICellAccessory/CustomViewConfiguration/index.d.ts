import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICellAccessory{
    /**
     * Configuration options for a custom accessory.
     */
    export class CustomViewConfiguration{
        /**
         * The custom view to display for the accessory.
         */
        customView: UIKit.UIView
        /**
         * The placement for the accessory.
         */
        placement: UIKit.UICellAccessory.Placement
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
         * A Boolean value that detemines whether to preserve the frame size of the custom view.
         */
        maintainsFixedSize: Swift.Bool
        /**
         * Creates a custom accessory options structure.
         * @paramLabel customView
         * @paramLabel placement
         * @paramLabel isHidden
         * @paramLabel reservedLayoutWidth
         * @paramLabel tintColor
         * @paramLabel maintainsFixedSize
         */
        constructor(customView: UIKit.UIView, placement: UIKit.UICellAccessory.Placement, isHidden: Swift.Bool, reservedLayoutWidth: UIKit.UICellAccessory.LayoutDimension, tintColor: UIKit.UIColor, maintainsFixedSize: Swift.Bool);
    }
}