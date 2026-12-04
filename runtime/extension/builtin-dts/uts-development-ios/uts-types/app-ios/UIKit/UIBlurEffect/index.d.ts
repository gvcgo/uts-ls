export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that applies a blurring effect to the content layered behind a visual effect view.
 */
export class UIBlurEffect extends UIKit.UIVisualEffect{
    /**
     * Creates a blur effect with the designated style.
     * @paramLabel style
     */
    constructor(style: UIKit.UIBlurEffect.Style);
    /**
     * Creates a blur effect with the designated style.
     */
    constructor();
}