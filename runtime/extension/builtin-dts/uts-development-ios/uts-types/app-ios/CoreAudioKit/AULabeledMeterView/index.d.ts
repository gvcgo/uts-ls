import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';

export class AULabeledMeterView extends UIKit.UIView{
    level: Swift.Float
    vertical: Swift.Bool
    /**
     * @paramLabel data
     */
    configure(data: ): void;
    label: Swift.String
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    accessibilityTraits: UIKit.UIAccessibilityTraits
    /**
     * @paramLabel toSuperview
     */
    willMove(toSuperview: UIKit.UIView): void;
    tintColorDidChange(): void;
    /**
     * @paramLabel of
     */
    layoutSublayers(of: QuartzCore.CALayer): void;
}