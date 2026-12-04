import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as ReplayKit from 'ReplayKit';
import * as Swift from 'Swift';

/**
 * A view displaying a broadcast button that, when tapped, shows a broadcast picker.
 */
export class RPSystemBroadcastPickerView extends UIKit.UIView{
    /**
     * A bundle identifier of a broadcast extension.
     */
    preferredExtension: Swift.String
    /**
     * A Boolean value that indicates whether the microphone button is visible in the broadcast picker.
     */
    showsMicrophoneButton: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}