import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as HealthKitUI from 'HealthKitUI';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

export class HKActivityRingView extends UIKit.UIView{
    activitySummary: HealthKit.HKActivitySummary
    /**
     * @paramLabel _
     * @paramLabel animated
     */
    setActivitySummary(param1: HealthKit.HKActivitySummary, animated: Swift.Bool): void;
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