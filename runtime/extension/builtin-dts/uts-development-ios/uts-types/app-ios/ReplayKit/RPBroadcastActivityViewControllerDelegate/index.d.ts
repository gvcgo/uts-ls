import * as ReplayKit from 'ReplayKit';

/**
 * The protocol you implement to respond to changes to a broadcast activity user interface.
 */
export interface RPBroadcastActivityViewControllerDelegate<RPBroadcastActivityViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Indicates that the broadcast activity view controller is ready to be dismissed.
     * @paramLabel _
     * @paramLabel didFinishWith
     * @paramLabel error
     */
    broadcastActivityViewController<RPBroadcastActivityViewControllerDelegate>(param1: ReplayKit.RPBroadcastActivityViewController, didFinishWith: ReplayKit.RPBroadcastController, error: Error): void;
}