import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionMessenger{
    export namespace Messages{
        export class Iterator<Message>{
            /**
             * Asynchronously advances to the next element and returns it, or ends the
 
sequence if there is no next element.
             */
            next<Message>(): [Message, GroupActivities.GroupSessionMessenger.MessageContext];
        }
    }
}