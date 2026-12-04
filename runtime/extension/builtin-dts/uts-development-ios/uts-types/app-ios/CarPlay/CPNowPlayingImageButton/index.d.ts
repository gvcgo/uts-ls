import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A button that displays an image. 
 */
export class CPNowPlayingImageButton extends CarPlay.CPNowPlayingButton{
    /**
     * Creates a Now Playing button that displays a custom image and invokes a handler.
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(image: UIKit.UIImage, handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
    /**
     * The image that the button displays.
     */
    image: UIKit.UIImage
    /**
     * Creates a Now Playing button that displays a custom image and invokes a handler.
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPNowPlayingButton))=> void);
}