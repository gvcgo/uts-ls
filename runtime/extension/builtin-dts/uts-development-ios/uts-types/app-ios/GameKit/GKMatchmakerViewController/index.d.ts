import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An interface that allows a player to invite other players to a real-time game and automatch to fill any empty slots.
 */
export class GKMatchmakerViewController extends UIKit.UINavigationController{
    /**
     * The object that handles matchmaker view controller changes.
     */
    matchmakerDelegate: GameKit.GKMatchmakerViewControllerDelegate
    /**
     * The configuration for the desired match.
     */
    matchRequest: GameKit.GKMatchRequest
    /**
     * A Boolean value that indicates whether the match is hosted or peer-to-peer.
     */
    isHosted: Swift.Bool
    /**
     * The mode that a multiplayer game uses to find players.
     */
    matchmakingMode: GameKit.GKMatchmakingMode
    /**
     * A Boolean value that indicates whether your game can start after a minimum number of players join a match.
     */
    canStartWithMinimumPlayers: Swift.Bool
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel matchRequest
     */
    constructor(matchRequest: GameKit.GKMatchRequest);
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel invite
     */
    constructor(invite: GameKit.GKInvite);
    /**
     * Invites additional players to join an existing match.
     * @paramLabel to
     */
    addPlayers(to: GameKit.GKMatch): void;
    /**
     * Updates a player’s status on the view to show that the player has connected or disconnected from your server.
     * @paramLabel _
     * @paramLabel didConnect
     */
    setHostedPlayer(param1: GameKit.GKPlayer, didConnect: Swift.Bool): void;
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a matchmaker view controller to present to a player who accepts an invitation.
     */
    constructor();
    /**
     * Updates a player’s status on the view to show that the player has connected or disconnected from your server.
     * @paramLabel _
     * @paramLabel connected
     */
    setHostedPlayer(param1: Swift.String, connected: Swift.Bool): void;
}