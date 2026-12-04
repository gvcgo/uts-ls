import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 protocol defines the methods that your delegate object can implement to handle events related to the 
 class.
 */
export interface MCBrowserViewControllerDelegate<MCBrowserViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Called when the browser view controller is dismissed with peers connected in a session.
     * @paramLabel _
     */
    browserViewControllerDidFinish<MCBrowserViewControllerDelegate>(param1: MultipeerConnectivity.MCBrowserViewController): void;
    /**
     * Called when the user cancels the browser view controller.
     * @paramLabel _
     */
    browserViewControllerWasCancelled<MCBrowserViewControllerDelegate>(param1: MultipeerConnectivity.MCBrowserViewController): void;
    /**
     * Called when a new peer is discovered to decide whether to show it in the user interface.
     * @paramLabel _
     * @paramLabel shouldPresentNearbyPeer
     * @paramLabel withDiscoveryInfo
     */
    browserViewController<MCBrowserViewControllerDelegate>(param1: MultipeerConnectivity.MCBrowserViewController, shouldPresentNearbyPeer: MultipeerConnectivity.MCPeerID, withDiscoveryInfo: ): Swift.Bool;
}