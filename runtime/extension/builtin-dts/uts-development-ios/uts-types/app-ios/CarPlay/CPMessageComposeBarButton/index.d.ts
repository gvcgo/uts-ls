import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A button that activates Siri and initiates the compose message flow.
 */
export class CPMessageComposeBarButton extends CarPlay.CPBarButton{
    /**
     * Creates a message compose button that displays a custom image.
     */
    constructor();
    /**
     * Creates a message compose button that displays a custom image.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
    /**
     * Creates a message compose button that displays a custom image.
     * @paramLabel type
     * @paramLabel handler
     */
    constructor(type: CarPlay.CPBarButton., handler: (param0: (CarPlay.CPBarButton))=> void);
}