import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A view that provides an audio switcher user interface.
 */
export class CAInterAppAudioSwitcherView extends UIKit.UIView{
    isShowingAppNames: Swift.Bool
    /**
     * @paramLabel _
     */
    setOutputAudioUnit(param1: Swift.OpaquePointer): void;
    contentWidth(): CoreGraphics.CGFloat;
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