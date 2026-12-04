import * as Foundation from 'Foundation';
import * as ReplayKit from 'ReplayKit';

/**
 * The protocol you implement to respond to changes in a live broadcast.
 */
export interface RPBroadcastControllerDelegate<RPBroadcastControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the broadcast service the broadcast URL has been updated.
     * @paramLabel _
     * @paramLabel didFinishWithError
     */
    broadcastController<RPBroadcastControllerDelegate>(param1: ReplayKit.RPBroadcastController, didFinishWithError: Error): void;
    /**
     * Tells the broadcast service the broadcast URL has been updated.
     * @paramLabel _
     * @paramLabel didUpdateServiceInfo
     */
    broadcastController<RPBroadcastControllerDelegate>(param1: ReplayKit.RPBroadcastController, didUpdateServiceInfo: ): void;
    /**
     * Tells the broadcast service the broadcast URL has been updated.
     * @paramLabel _
     * @paramLabel didUpdateBroadcast
     */
    broadcastController<RPBroadcastControllerDelegate>(param1: ReplayKit.RPBroadcastController, didUpdateBroadcast: Foundation.URL): void;
}