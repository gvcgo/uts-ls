import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * The dashboard that allows players to access their Game Center data in your game.
 */
export class GKGameCenterViewController extends UIKit.UINavigationController{
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a view controller that presents the specified Game Center content.
     */
    constructor();
    /**
     * The view controller’s delegate.
     */
    gameCenterDelegate: GameKit.GKGameCenterControllerDelegate
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel state
     */
    constructor(state: GameKit.GKGameCenterViewControllerState);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel leaderboardID
     * @paramLabel playerScope
     * @paramLabel timeScope
     */
    constructor(leaderboardID: Swift.String, playerScope: GameKit.GKLeaderboard.PlayerScope, timeScope: GameKit.GKLeaderboard.TimeScope);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel leaderboard
     * @paramLabel playerScope
     */
    constructor(leaderboard: GameKit.GKLeaderboard, playerScope: GameKit.GKLeaderboard.PlayerScope);
    /**
     * Returns a view controller that presents the specified Game Center content.
     * @paramLabel achievementID
     */
    constructor(achievementID: Swift.String);
    /**
     * The content that the Game Center controller displays.
     */
    viewState: GameKit.GKGameCenterViewControllerState
    /**
     * A time filter that restricts the scores to display to the player.
     */
    leaderboardTimeScope: GameKit.GKLeaderboard.TimeScope
    /**
     * The named leaderboard that the view controller displays.
     */
    leaderboardIdentifier: Swift.String
}