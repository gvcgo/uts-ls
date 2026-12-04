import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * The drawing environment for an image renderer.
 */
export class UIGraphicsImageRendererContext extends UIKit.UIGraphicsRendererContext{
    /**
     * The current state of the drawing context, expressed as an object that manages image data in your app.
     */
    currentImage: UIKit.UIImage
    constructor();
}