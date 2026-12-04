export * from "./Entries"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class AnimationTimelineSchedule{
    /**
     * @paramLabel minimumInterval
     * @paramLabel paused
     */
    constructor(minimumInterval: Swift.Double, paused: Swift.Bool);
    /**
     * @paramLabel from
     * @paramLabel mode
     */
    entries(from: Foundation.Date, mode: SwiftUI.TimelineScheduleMode): SwiftUI.AnimationTimelineSchedule.Entries;
}