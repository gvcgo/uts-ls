import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 class presents nearby devices to the user and enables the user to invite nearby devices to a session. To use this class in iOS or tvOS, call methods from the underlying 
 class (
 and 
 for storyboards or 
 and 
 for nib-based views) to present and dismiss the view controller. In macOS, use the comparable 
 methods 
 and 
 instead.
 */
export class MCBrowserViewController extends UIKit.UIViewController{
    /**
     * Initializes a browser view controller with the provided browser and session.
     * @paramLabel serviceType
     * @paramLabel session
     */
    constructor(serviceType: Swift.String, session: MultipeerConnectivity.MCSession);
    /**
     * Initializes a browser view controller with the provided browser and session.
     * @paramLabel browser
     * @paramLabel session
     */
    constructor(browser: MultipeerConnectivity.MCNearbyServiceBrowser, session: MultipeerConnectivity.MCSession);
    /**
     * The delegate object that handles browser-view-controller-related events.
     */
    delegate: MultipeerConnectivity.MCBrowserViewControllerDelegate
    /**
     * The browser object that is used for discovering peers.
     */
    browser: MultipeerConnectivity.MCNearbyServiceBrowser
    /**
     * The multipeer session to which the invited peers are connected.
     */
    session: MultipeerConnectivity.MCSession
    /**
     * The minimum number of peers that need to be in a session, including the local peer.
     */
    minimumNumberOfPeers: Swift.Int
    /**
     * The maximum number of peers allowed in a session, including the local peer.
     */
    maximumNumberOfPeers: Swift.Int
    /**
     * Initializes a browser view controller with the provided browser and session.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a browser view controller with the provided browser and session.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a browser view controller with the provided browser and session.
     */
    constructor();
}