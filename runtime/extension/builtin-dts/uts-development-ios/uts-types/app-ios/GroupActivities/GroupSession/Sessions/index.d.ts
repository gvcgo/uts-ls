export * from "./Iterator"

import * as GroupActivities from 'GroupActivities';

export namespace GroupSession{
    /**
     * An asynchronous sequence of sessions you use to manage a specific activity.
     */
    export class Sessions<ActivityType>{
        /**
         * Creates the asynchronous iterator that produces elements of this
 
asynchronous sequence.
         */
        makeAsyncIterator<ActivityType>(): GroupActivities.GroupSession;
    }
}