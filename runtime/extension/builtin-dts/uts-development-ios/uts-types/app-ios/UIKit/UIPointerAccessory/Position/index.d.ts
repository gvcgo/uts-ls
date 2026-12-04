import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

export namespace UIPointerAccessory{
    /**
     * A structure that specifies the position of the accessory relative to the primary pointer.
     */
    export class Position{
        /**
         * A constant that specifies the default offset of an accessory from the primary pointer shape.
         */
        static defaultOffset: CoreGraphics.CGFloat
        /**
         * The offset of the accessory from the primary pointer.
         */
        offset: CoreGraphics.CGFloat
        /**
         * The angle of the accessory’s position, measured in radians clockwise from the top of the primary pointer.
         */
        angle: CoreGraphics.CGFloat
        /**
         * Creates a custom accessory position with the specified offset and angle.
         * @paramLabel offset
         * @paramLabel angle
         */
        constructor(offset: CoreGraphics.CGFloat, angle: CoreGraphics.CGFloat);
        /**
         * An accessory position at the top of the primary pointer.
         */
        static top: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the top-right of the primary pointer.
         */
        static topRight: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the right of the primary pointer.
         */
        static right: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the bottom-right of the primary pointer.
         */
        static bottomRight: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the bottom of the primary pointer.
         */
        static bottom: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the bottom-left of the primary pointer.
         */
        static bottomLeft: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the left of the primary pointer.
         */
        static left: UIKit.UIPointerAccessory.Position
        /**
         * An accessory position at the top-left of the primary pointer.
         */
        static topLeft: UIKit.UIPointerAccessory.Position
    }
}