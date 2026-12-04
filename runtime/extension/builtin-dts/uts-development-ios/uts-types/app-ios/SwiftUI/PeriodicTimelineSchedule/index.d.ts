export * from "./Entries"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

export class PeriodicTimelineSchedule{
    /**
     * @paramLabel from
     * @paramLabel by
     */
    constructor(from: Foundation.Date, by: Swift.Double);
    /**
     * @paramLabel from
     * @paramLabel mode
     */
    entries(from: Foundation.Date, mode: SwiftUI.TimelineScheduleMode): SwiftUI.PeriodicTimelineSchedule.Entries;
}