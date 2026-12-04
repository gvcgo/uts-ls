import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';

export class AULimiterControlsView extends UIKit.UIView{
    meter: CoreAudioKit.AULabeledMeterView
    knobs: CoreAudioKit.AUKnobControl[]
    bounds: CoreFoundation.CGRect
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel _
     */
    setMeterLabel(param1: Swift.String): void;
}