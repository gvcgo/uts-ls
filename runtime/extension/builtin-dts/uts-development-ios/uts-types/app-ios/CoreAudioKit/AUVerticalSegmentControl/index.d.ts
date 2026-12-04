import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';

export class AUVerticalSegmentControl extends UIKit.UIControl{
    /**
     * @paramLabel frame
     * @paramLabel data
     */
    constructor(frame: CoreFoundation.CGRect, data: []);
    accessibilityElements: any[]
    removeFromSuperview(): void;
    /**
     * @paramLabel notification
     */
    segmentSelectionChanged(notification: Foundation.Notification): void;
    /**
     * @paramLabel notification
     */
    segmentEnabledChanged(notification: Foundation.Notification): void;
    /**
     * @paramLabel at
     * @paramLabel enabled
     */
    setSegment(at: Swift.Int, enabled: Swift.Bool): void;
    /**
     * @paramLabel at
     */
    color(at: Swift.Int): UIKit.UIColor;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    layoutSubviews(): void;
}