export * from "./Item"

import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionEvent{
    export namespace Action{
        export class QueueChange{
            /**
             * @paramLabel _
             */
            static setUpNext(param1: GroupActivities.GroupSessionEvent.Action.QueueChange.Item): GroupActivities.GroupSessionEvent.Action.QueueChange;
            /**
             * @paramLabel _
             */
            static added(param1: GroupActivities.GroupSessionEvent.Action.QueueChange.Item): GroupActivities.GroupSessionEvent.Action.QueueChange;
        }
    }
}