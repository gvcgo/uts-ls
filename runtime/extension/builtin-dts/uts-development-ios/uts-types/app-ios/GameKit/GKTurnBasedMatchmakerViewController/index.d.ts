import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An interface that allows a player to invite other players to a turn-based match and automatch to fill any empty slots.
 */
export class GKTurnBasedMatchmakerViewController extends UIKit.UINavigationController{
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     */
    constructor();
    /**
     * The object that handles turn-based matchmaker view controller changes.
     */
    turnBasedMatchmakerDelegate: GameKit.GKTurnBasedMatchmakerViewControllerDelegate
    /**
     * A Boolean value that determines whether the view controller shows existing matches.
     */
    showExistingMatches: Swift.Bool
    /**
     * The mode that a multiplayer game uses to find players.
     */
    matchmakingMode: GameKit.GKMatchmakingMode
    /**
     * Creates a matchmaker view controller for the local player to start inviting other players to a turn-based game.
     * @paramLabel matchRequest
     */
    constructor(matchRequest: GameKit.GKMatchRequest);
}