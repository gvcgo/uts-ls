import * as GroupActivities from 'GroupActivities';

export namespace GroupSession{
    export namespace Sessions{
        export class Iterator<ActivityType>{
            /**
             * Asynchronously advances to the next element and returns it, or ends the
 
sequence if there is no next element.
             */
            next<ActivityType>(): GroupActivities.GroupSession<ActivityType>;
        }
    }
}