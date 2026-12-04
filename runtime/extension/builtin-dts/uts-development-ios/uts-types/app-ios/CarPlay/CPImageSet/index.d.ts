import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * Light and dark representations of an image.
 */
export class CPImageSet extends ObjectiveC.NSObject{
    /**
     * Creates an image set with light and dark versions of an image.
     * @paramLabel lightContentImage
     * @paramLabel darkContentImage
     */
    constructor(lightContentImage: UIKit.UIImage, darkContentImage: UIKit.UIImage);
    /**
     * The image the system displays when the user interface style is light.
     */
    lightContentImage: UIKit.UIImage
    /**
     * The image the system displays when the user interface style is dark.
     */
    darkContentImage: UIKit.UIImage
}