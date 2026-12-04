import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as RoomPlan from 'RoomPlan';

export class RoomCaptureView extends UIKit.UIView{
    captureSession: RoomPlan.RoomCaptureSession
    delegate: RoomPlan.RoomCaptureViewDelegate
    isModelEnabled: Swift.Bool
    subviews: UIKit.UIView[]
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel _
     */
    traitCollectionDidChange(param1: UIKit.UITraitCollection): void;
    layoutSubviews(): void;
}