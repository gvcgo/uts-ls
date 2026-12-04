import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that defines the pointer shape and effect.
 */
export class UIPointerStyle extends ObjectiveC.NSObject{
    /**
     * Accessories to display alongside the pointer.
     */
    accessories: UIKit.UIPointerAccessory[]
    /**
     * Hides the pointer when it moves over the current region.
     */
    static hidden(): UIPointerStyle;
    /**
     * Morphs the pointer into a default system-style pointer.
     */
    static system(): UIPointerStyle;
    /**
     * Morphs the pointer into the provided shape when hovering over the current region.
     * @paramLabel effect
     * @paramLabel shape
     */
    constructor(effect: UIKit.UIPointerEffect, shape: UIKit.UIPointerShape);
    /**
     * Morphs the pointer into the provided shape when hovering over the current region.
     * @paramLabel shape
     * @paramLabel constrainedAxes
     */
    constructor(shape: UIKit.UIPointerShape, constrainedAxes: UIKit.UIAxis);
}