import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionEvent{
    export namespace Action{
        export namespace QueueChange{
            export class Item{
                /**
                 * @paramLabel _
                 */
                static song(param1: Swift.String): GroupActivities.GroupSessionEvent.Action.QueueChange.Item;
                /**
                 * @paramLabel _
                 */
                static container(param1: Swift.String): GroupActivities.GroupSessionEvent.Action.QueueChange.Item;
            }
        }
    }
}