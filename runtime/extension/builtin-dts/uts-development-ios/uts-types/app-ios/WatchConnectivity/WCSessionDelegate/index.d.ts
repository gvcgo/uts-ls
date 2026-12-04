import * as Foundation from 'Foundation';
import * as WatchConnectivity from 'WatchConnectivity';

/**
 * A delegate protocol that defines methods for receiving messages sent by a 
 object.  
 */
export interface WCSessionDelegate<WCSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel activationDidCompleteWith
     * @paramLabel error
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, activationDidCompleteWith: WatchConnectivity.WCSessionActivationState, error: Error): void;
    /**
     * Tells the delegate that the session will stop communicating with the current Apple Watch.
     * @paramLabel _
     */
    sessionDidBecomeInactive<WCSessionDelegate>(param1: WatchConnectivity.WCSession): void;
    /**
     * Tells the delegate that the session has delivered all the data from the previous session, and that communication with the Apple Watch has ended.
     * @paramLabel _
     */
    sessionDidDeactivate<WCSessionDelegate>(param1: WatchConnectivity.WCSession): void;
    /**
     * Indicates a change to the counterpart’s information.
     * @paramLabel _
     */
    sessionWatchStateDidChange<WCSessionDelegate>(param1: WatchConnectivity.WCSession): void;
    /**
     * Indicates a change to the counterpart’s reachability status.
     * @paramLabel _
     */
    sessionReachabilityDidChange<WCSessionDelegate>(param1: WatchConnectivity.WCSession): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveMessage
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveMessage: ): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveMessage
     * @paramLabel replyHandler
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveMessage: , replyHandler: (param0: ())=> void): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveMessageData
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveMessageData: Foundation.Data): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveMessageData
     * @paramLabel replyHandler
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveMessageData: Foundation.Data, replyHandler: (param0: (Foundation.Data))=> void): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveApplicationContext
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveApplicationContext: ): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didFinish
     * @paramLabel error
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didFinish: WatchConnectivity.WCSessionUserInfoTransfer, error: Error): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceiveUserInfo
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceiveUserInfo: ): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didFinish
     * @paramLabel error
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didFinish: WatchConnectivity.WCSessionFileTransfer, error: Error): void;
    /**
     * Tells the delegate that a file transfer has finished successfully or ended because of an error.
     * @paramLabel _
     * @paramLabel didReceive
     */
    session<WCSessionDelegate>(param1: WatchConnectivity.WCSession, didReceive: WatchConnectivity.WCSessionFile): void;
}