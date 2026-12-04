export * from "./Entries"

import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

export class EveryMinuteTimelineSchedule{
    constructor();
    /**
     * @paramLabel from
     * @paramLabel mode
     */
    entries(from: Foundation.Date, mode: SwiftUI.TimelineScheduleMode): SwiftUI.EveryMinuteTimelineSchedule.Entries;
}