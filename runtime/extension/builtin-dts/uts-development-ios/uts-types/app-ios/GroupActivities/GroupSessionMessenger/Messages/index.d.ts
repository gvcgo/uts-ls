export * from "./Iterator"

import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionMessenger{
    /**
     * An asynchronous sequence of messages sent to the session.
     */
    export class Messages<Message>{
        /**
         * Creates the asynchronous iterator that produces elements of this
 
asynchronous sequence.
         */
        makeAsyncIterator<Message>(): GroupActivities.GroupSessionMessenger.Messages;
    }
}