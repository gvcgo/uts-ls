import * as ObjectiveC from 'ObjectiveC';
import * as PushKit from 'PushKit';

/**
 * An object that contains information about a received PushKit notification.
 */
export class PKPushPayload extends ObjectiveC.NSObject{
    /**
     * The type value indicating how to interpret the payload.
     */
    type: PushKit.PKPushType
    /**
     * The contents of the received payload.
     */
    dictionaryPayload: 
    constructor();
}