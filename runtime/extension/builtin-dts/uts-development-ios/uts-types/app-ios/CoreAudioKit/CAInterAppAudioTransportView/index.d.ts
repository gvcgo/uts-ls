import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view that provides an audio transport user interface.
 */
export class CAInterAppAudioTransportView extends UIKit.UIView{
    isEnabled: Swift.Bool
    isPlaying: Swift.Bool
    isRecording: Swift.Bool
    isConnected: Swift.Bool
    labelColor: UIKit.UIColor
    currentTimeLabelFont: UIKit.UIFont
    rewindButtonColor: UIKit.UIColor
    playButtonColor: UIKit.UIColor
    pauseButtonColor: UIKit.UIColor
    recordButtonColor: UIKit.UIColor
    /**
     * @paramLabel _
     */
    setOutputAudioUnit(param1: Swift.OpaquePointer): void;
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