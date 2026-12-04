import * as ObjectiveC from 'ObjectiveC';
import * as ReplayKit from 'ReplayKit';
import * as Foundation from 'Foundation';

/**
 * An object that sends messages to the broadcasting app.
 */
export class RPBroadcastHandler extends ObjectiveC.NSObject{
    /**
     * Sends information about the current broadcast to the broadcasting app.
     * @paramLabel _
     */
    updateServiceInfo(param1: ): void;
    /**
     * Sends the current broadcast URL to the broadcast controller.
     * @paramLabel _
     */
    updateBroadcast(param1: Foundation.URL): void;
    constructor();
}