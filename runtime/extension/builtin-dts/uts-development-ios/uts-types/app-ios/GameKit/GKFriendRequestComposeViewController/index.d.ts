import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * Your game uses the 
 class to present a screen that allows the local player to send friend requests to other players.
 */
export class GKFriendRequestComposeViewController extends UIKit.UINavigationController{
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * Returns the maximum number of recipients permitted in a single request.
     */
    static maxNumberOfRecipients(): Swift.Int;
    /**
     * Sets the text message included in the friend invitation.
     * @paramLabel _
     */
    setMessage(param1: Swift.String): void;
    /**
     * Adds recipients based on their Game Center player identifiers.
     * @paramLabel _
     */
    addRecipientPlayers(param1: GameKit.GKPlayer[]): void;
    /**
     * Adds recipients based on their Game Center player identifiers.
     * @paramLabel withPlayerIDs
     */
    addRecipients(withPlayerIDs: Swift.String[]): void;
    /**
     * Adds recipients based on their Game Center player identifiers.
     * @paramLabel withEmailAddresses
     */
    addRecipients(withEmailAddresses: Swift.String[]): void;
    /**
     * The view controller’s delegate
     */
    composeViewDelegate: GameKit.GKFriendRequestComposeViewControllerDelegate
}