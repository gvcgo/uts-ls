import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace GCVirtualController{
    /**
     * The properties of a virtual controller’s element that you can customize.
     */
    export class ElementConfiguration extends ObjectiveC.NSObject{
        /**
         * A Boolean value that determines whether the virtual controller hides the element.
         */
        isHidden: Swift.Bool
        /**
         * The Bezier path for the shape of an element.
         */
        path: UIKit.UIBezierPath
        /**
         * A Boolean value that determines whether the thumbstick element behaves as a touchpad.
         */
        actsAsTouchpad: Swift.Bool
        constructor();
    }
}