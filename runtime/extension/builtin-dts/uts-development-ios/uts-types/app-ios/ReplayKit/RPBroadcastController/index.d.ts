import * as ObjectiveC from 'ObjectiveC';
import * as ReplayKit from 'ReplayKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object containing methods for starting and controlling a broadcast.
 */
export class RPBroadcastController extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the controller is broadcasting.
     */
    isBroadcasting: Swift.Bool
    /**
     * A Boolean value indicating whether the broadcast is paused.
     */
    isPaused: Swift.Bool
    /**
     * A URL that redirects users to an ongoing or completed broadcast.
     */
    broadcastURL: Foundation.URL
    /**
     * Information updated by the service during a broadcast.
     */
    serviceInfo: 
    /**
     * The delegate for the broadcast controller.
     */
    delegate: ReplayKit.RPBroadcastControllerDelegate
    /**
     * The bundle ID for the selected broadcast service.
     */
    broadcastExtensionBundleID: Swift.String
    /**
     * Starts a broadcast.
     * @paramLabel handler
     */
    startBroadcast(handler: (param0: (Error))=> void): void;
    /**
     * Pauses the current broadcast.
     */
    pauseBroadcast(): void;
    /**
     * Resumes a paused broadcast.
     */
    resumeBroadcast(): void;
    /**
     * Stops the current broadcast.
     * @paramLabel handler
     */
    finishBroadcast(handler: (param0: (Error))=> void): void;
    constructor();
}