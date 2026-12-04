import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Foundation from 'Foundation';
import * as Self from 'Self';

export interface TimelineSchedule<Self.Entries>{
    /**
     * @paramLabel from
     * @paramLabel mode
     */
    entries<TimelineSchedule>(from: Foundation.Date, mode: SwiftUI.TimelineScheduleMode): Self.Entries;
    /**
     * @paramLabel minimumInterval
     * @paramLabel paused
     */
    /**
     * @paramLabel from
     * @paramLabel by
     */
    /**
     * @paramLabel _
     */
}

export namespace TimelineSchedule{
    export var animation: SwiftUI.AnimationTimelineSchedule
    export function animation<TimelineSchedule = SwiftUI.AnimationTimelineSchedule>(minimumInterval: Swift.Double, paused: Swift.Bool): SwiftUI.AnimationTimelineSchedule;
    export function periodic<TimelineSchedule = SwiftUI.PeriodicTimelineSchedule>(from: Foundation.Date, by: Swift.Double): SwiftUI.PeriodicTimelineSchedule;
    export var everyMinute: SwiftUI.EveryMinuteTimelineSchedule
    export function explicit<TimelineSchedule = SwiftUI.ExplicitTimelineSchedule<S>, S>(param1: S): SwiftUI.ExplicitTimelineSchedule<S>;
}