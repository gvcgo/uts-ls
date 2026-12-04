import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as WatchConnectivity from 'WatchConnectivity';
import * as Swift from 'Swift';

/**
 * The object that initiates communication between a WatchKit extension and its companion iOS app. 
 */
export class WCSession extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value indicating whether the current iOS device is able to use a session object.
     */
    static isSupported(): Swift.Bool;
    /**
     * Returns the singleton session object for the current device. 
     */
    static default: WatchConnectivity.WCSession
    /**
     * The delegate for the session object
     */
    delegate: WatchConnectivity.WCSessionDelegate
    /**
     * Activates the session asynchronously. 
     */
    activate(): void;
    /**
     * The current activation state of the session.
     */
    activationState: WatchConnectivity.WCSessionActivationState
    /**
     * A Boolean value that indicates whether the session has more content to deliver.
     */
    hasContentPending: Swift.Bool
    /**
     * A Boolean indicating whether the current iPhone has a paired Apple Watch.
     */
    isPaired: Swift.Bool
    /**
     * A Boolean value indicating whether the currently paired and active Apple Watch has installed the app.
     */
    isWatchAppInstalled: Swift.Bool
    /**
     * A Boolean value indicating whether the Watch app’s complication is in use on the currently paired and active Apple Watch.
     */
    isComplicationEnabled: Swift.Bool
    /**
     * The number of remaining times you can send complication data from the iOS app to the WatchKit extension.
     */
    remainingComplicationUserInfoTransfers: Swift.Int
    /**
     * A directory for storing information specific to the currently paired and active Apple Watch.
     */
    watchDirectoryURL: Foundation.URL
    /**
     * A Boolean value indicating whether the counterpart app is available for live messaging.
     */
    isReachable: Swift.Bool
    /**
     * Sends a message immediately to the paired and active device and optionally handles a response. 
     * @paramLabel _
     * @paramLabel replyHandler
     * @paramLabel errorHandler
     */
    sendMessage(param1: , replyHandler: (param0: ())=> void, errorHandler: (param0: (Error))=> void): void;
    /**
     * Sends a data object immediately to the paired and active device and optionally handles a response.
     * @paramLabel _
     * @paramLabel replyHandler
     * @paramLabel errorHandler
     */
    sendMessageData(param1: Foundation.Data, replyHandler: (param0: (Foundation.Data))=> void, errorHandler: (param0: (Error))=> void): void;
    /**
     * The most recent contextual data sent to the paired and active device. 
     */
    applicationContext: 
    /**
     * Sends a dictionary of values that a paired and active device can use to synchronize its state.
     * @paramLabel _
     */
    updateApplicationContext(param1: ): void;
    /**
     * A dictionary containing the last update data received from a paired and active device. 
     */
    receivedApplicationContext: 
    /**
     * Sends the specified data dictionary to the counterpart.
     * @paramLabel _
     */
    transferUserInfo(param1: ): WatchConnectivity.WCSessionUserInfoTransfer;
    /**
     * Sends complication-related data from the iOS app to the WatchKit extension. 
     * @paramLabel _
     */
    transferCurrentComplicationUserInfo(param1: ): WatchConnectivity.WCSessionUserInfoTransfer;
    /**
     * An array of in-progress data transfers.
     */
    outstandingUserInfoTransfers: WatchConnectivity.WCSessionUserInfoTransfer[]
    /**
     * Sends the specified file and optional dictionary to the counterpart.
     * @paramLabel _
     * @paramLabel metadata
     */
    transferFile(param1: Foundation.URL, metadata: ): WatchConnectivity.WCSessionFileTransfer;
    /**
     * An array of in-progress file transfers.
     */
    outstandingFileTransfers: WatchConnectivity.WCSessionFileTransfer[]
}