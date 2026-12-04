import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as HomeKit from 'HomeKit';

/**
 * The view into which a video stream or an image snapshot is rendered.
 */
export class HMCameraView extends UIKit.UIView{
    cameraSource: HomeKit.HMCameraSource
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