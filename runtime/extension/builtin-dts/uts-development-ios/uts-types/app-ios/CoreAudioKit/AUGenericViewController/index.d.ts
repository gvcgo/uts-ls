import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreAudioKit from 'CoreAudioKit';
import * as AudioToolbox from 'AudioToolbox';

export class AUGenericViewController extends UIKit.UIViewController{
    auAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}