export * from "./QueueChange"

import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionEvent{
    /**
     * A playback-related change that occurs during the session.
     */
    export class Action{
        static play: GroupActivities.GroupSessionEvent.Action
        static pause: GroupActivities.GroupSessionEvent.Action
        static seek: GroupActivities.GroupSessionEvent.Action
        /**
         * @paramLabel item
         */
        static skip(item: Swift.String): GroupActivities.GroupSessionEvent.Action;
        static updatedQueue: GroupActivities.GroupSessionEvent.Action
        /**
         * @paramLabel _
         */
        static updatedQueue(param1: GroupActivities.GroupSessionEvent.Action.QueueChange): GroupActivities.GroupSessionEvent.Action;
    }
}