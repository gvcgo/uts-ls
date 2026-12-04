export * from "./Cadence"

import * as SwiftUI from 'SwiftUI';
import * as Foundation from 'Foundation';

export namespace TimelineView{
    export class Context<Schedule, Content>{
        date: Foundation.Date
        cadence: SwiftUI.TimelineView
        invalidateTimelineContent<Schedule, Content>(): void;
    }
}