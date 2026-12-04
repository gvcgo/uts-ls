import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as QuartzCore from 'QuartzCore';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';

export class AULimiterGraphView extends UIKit.UIView{
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel level
     */
    add(level: CoreGraphics.CGFloat): void;
    /**
     * @paramLabel of
     */
    layoutSublayers(of: QuartzCore.CALayer): void;
    tintColorDidChange(): void;
}