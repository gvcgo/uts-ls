export * from "./Context"

import * as SwiftUI from 'SwiftUI';

export class TimelineView<Schedule, Content>{
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Schedule, Content>(param1: Schedule, content: (param0: (SwiftUI.TimelineView))=> Content);
}