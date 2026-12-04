import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that amplifies and adjusts the color of the content layered behind a visual effect view.
 */
export class UIVibrancyEffect extends UIKit.UIVisualEffect{
    /**
     * Creates a vibrancy effect for a specific blur effect.
     * @paramLabel blurEffect
     */
    constructor(blurEffect: UIKit.UIBlurEffect);
    /**
     * Creates a vibrancy effect for a specific blur effect.
     */
    constructor();
    /**
     * Creates a vibrancy effect for a specific blur effect.
     * @paramLabel blurEffect
     * @paramLabel style
     */
    constructor(blurEffect: UIKit.UIBlurEffect, style: UIKit.UIVibrancyEffectStyle);
}