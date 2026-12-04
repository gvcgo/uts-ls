import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class ExplicitTimelineSchedule<Entries>{
    /**
     * @paramLabel _
     */
    constructor<Entries>(param1: Entries);
    /**
     * @paramLabel from
     * @paramLabel mode
     */
    entries<Entries>(from: Foundation.Date, mode: SwiftUI.TimelineScheduleMode): Entries;
}