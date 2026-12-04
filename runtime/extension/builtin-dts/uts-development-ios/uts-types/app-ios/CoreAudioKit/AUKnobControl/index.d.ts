import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';

export class AUKnobControl extends UIKit.UIControl{
    value: Swift.Float
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    accessibilityTraits: UIKit.UIAccessibilityTraits
    accessibilityIncrement(): void;
    accessibilityDecrement(): void;
    /**
     * @paramLabel with
     */
    configure(_with: ): void;
    tintColorDidChange(): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    beginTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    continueTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    endTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): void;
}