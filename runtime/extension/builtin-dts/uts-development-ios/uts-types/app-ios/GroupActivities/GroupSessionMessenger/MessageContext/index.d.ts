import * as GroupActivities from 'GroupActivities';

export namespace GroupSessionMessenger{
    /**
     * A structure that contains additional information about an incoming message, such as which device sent it.
     */
    export class MessageContext{
        /**
         * The participant device that sent the message.
         */
        source: GroupActivities.Participant
    }
}