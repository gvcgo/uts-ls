import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as AudioToolbox from 'AudioToolbox';
import * as CoreAudioKit from 'CoreAudioKit';

export class AUDistortionView extends UIKit.UIView{
    parameterDataSource: CoreAudioKit.CAAUViewParameterDataSource
    auAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    removeFromSuperview(): void;
    bounds: CoreFoundation.CGRect
    /**
     * @paramLabel parameter
     * @paramLabel value
     */
    set(parameter: Swift.UInt32, value: Swift.Float): void;
    /**
     * @paramLabel for
     */
    sectionName(_for: Swift.Int): Swift.String;
    /**
     * @paramLabel for
     */
    sectionColor(_for: Swift.Int): UIKit.UIColor;
    /**
     * @paramLabel at
     */
    showSection(at: Swift.Int): void;
}