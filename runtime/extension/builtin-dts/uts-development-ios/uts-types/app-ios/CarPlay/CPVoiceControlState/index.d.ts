import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A voice control state containing title variants and images for use by a voice control template.
 */
export class CPVoiceControlState extends ObjectiveC.NSObject{
    /**
     * Creates a voice control state.
     * @paramLabel identifier
     * @paramLabel titleVariants
     * @paramLabel image
     * @paramLabel repeats
     */
    constructor(identifier: Swift.String, titleVariants: Swift.String[], image: UIKit.UIImage, repeats: Swift.Bool);
    /**
     * The array of title variants for the voice control state.
     */
    titleVariants: Swift.String[]
    /**
     * The image displayed while the voice control template is in this state.
     */
    image: UIKit.UIImage
    /**
     * The string that your app uses to identify the voice control state.
     */
    identifier: Swift.String
    /**
     * A Boolean value that indicates whether the display of an animated image repeats the animation sequence indefinitely.
     */
    repeats: Swift.Bool
    /**
     * Creates a voice control state.
     */
    constructor();
}