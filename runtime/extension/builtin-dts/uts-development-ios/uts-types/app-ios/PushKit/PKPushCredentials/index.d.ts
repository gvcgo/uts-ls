import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PushKit from 'PushKit';

/**
 * An object that encapsulates the device token you use to deliver push notifications to your app.
 */
export class PKPushCredentials extends ObjectiveC.NSObject{
    /**
     * The push type constant associated with the token.
     */
    type: PushKit.PKPushType
    /**
     * A unique device token to use when sending push notifications to the current device. 
     */
    token: Foundation.Data
    constructor();
}