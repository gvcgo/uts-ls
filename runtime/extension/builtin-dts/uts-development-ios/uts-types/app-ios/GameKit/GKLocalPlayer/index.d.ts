import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * The local player who signs in to Game Center on the device running the game.
 */
export class GKLocalPlayer extends GameKit.GKPlayer{
    /**
     * The shared instance of the local player.
     */
    static local: GameKit.GKLocalPlayer
    /**
     * A Boolean value that indicates whether a local player has signed in to Game Center.
     */
    isAuthenticated: Swift.Bool
    /**
     * A Boolean value that indicates whether the local player is underage.
     */
    isUnderage: Swift.Bool
    /**
     * A Boolean value that indicates whether the player can join multiplayer games.
     */
    isMultiplayerGamingRestricted: Swift.Bool
    /**
     * A Boolean value that indicates whether the player can use personalized communication on the device.
     */
    isPersonalizedCommunicationRestricted: Swift.Bool
    /**
     * Loads players from the friends list or players that recently participated in a game with the local player.
     * @paramLabel completionHandler
     */
    loadRecentPlayers(completionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Loads players from the friends list or players that recently participated in a game with the local player.
     */
    loadRecentPlayers(): GameKit.GKPlayer[];
    /**
     * Loads players to whom the local player can issue a challenge.
     * @paramLabel completionHandler
     */
    loadChallengableFriends(completionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Loads players to whom the local player can issue a challenge.
     */
    loadChallengableFriends(): GameKit.GKPlayer[];
    /**
     * Sets the local player’s default leaderboard.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setDefaultLeaderboardIdentifier(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sets the local player’s default leaderboard.
     * @paramLabel _
     */
    setDefaultLeaderboardIdentifier(param1: Swift.String): void;
    /**
     * Loads the identifier for the local player’s default leaderboard.
     * @paramLabel completionHandler
     */
    loadDefaultLeaderboardIdentifier(completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Loads the identifier for the local player’s default leaderboard.
     */
    loadDefaultLeaderboardIdentifier(): Swift.String;
    /**
     * Generates a signature so that a third-party server can authenticate the local player.
     * @paramLabel forIdentityVerificationSignature
     */
    fetchItems(forIdentityVerificationSignature: (param0: [Foundation.URL, Foundation.Data, Foundation.Data, Swift.UInt64, Error])=> void): void;
    fetchItemsForIdentityVerificationSignature(): [Foundation.URL, Foundation.Data, Foundation.Data, Swift.UInt64];
    constructor();
    /**
     * Registers a listener for a particular event.
     * @paramLabel _
     */
    register(param1: GameKit.GKLocalPlayerListener): void;
    /**
     * Unregisters a listener object.
     * @paramLabel _
     */
    unregisterListener(param1: GameKit.GKLocalPlayerListener): void;
    /**
     * Unregisters all listeners in your game.
     */
    unregisterAllListeners(): void;
    /**
     * Retrieves a list of player identifiers for the local player’s friends.
     * @paramLabel completionHandler
     */
    loadFriendPlayers(completionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Generates a signature so that a third-party server can authenticate the local player.
     * @paramLabel completionHandler
     */
    generateIdentityVerificationSignature(completionHandler: (param0: [Foundation.URL, Foundation.Data, Foundation.Data, Swift.UInt64, Error])=> void): void;
    /**
     * Generates a signature so that a third-party server can authenticate the local player.
     */
    generateIdentityVerificationSignature(): [Foundation.URL, Foundation.Data, Foundation.Data, Swift.UInt64];
    /**
     * Retrieves a list of player identifiers for the local player’s friends.
     * @paramLabel completionHandler
     */
    loadFriendsObsoleted(completionHandler: (param0: [Swift.String[], Error])=> void): void;
    /**
     * The player identifiers for the local player’s friends.
     */
    friends: Swift.String[]
    /**
     * Returns whether the player authorizes your game to access their friends list.
     * @paramLabel _
     */
    loadFriendsAuthorizationStatus(param1: (param0: [GameKit.GKFriendsAuthorizationStatus, Error])=> void): void;
    /**
     * Returns whether the player authorizes your game to access their friends list.
     */
    loadFriendsAuthorizationStatus(): GameKit.GKFriendsAuthorizationStatus;
    /**
     * Loads the player’s friends list, scoped by the identifiers, if the player and their friends grant access.
     * @paramLabel _
     */
    loadFriends(param1: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Loads the player’s friends list, scoped by the identifiers, if the player and their friends grant access.
     */
    loadFriends(): GameKit.GKPlayer[];
    /**
     * Loads the player’s friends list, scoped by the identifiers, if the player and their friends grant access.
     * @paramLabel identifiedBy
     * @paramLabel completionHandler
     */
    loadFriends(identifiedBy: Swift.String[], completionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
    /**
     * Loads the player’s friends list, scoped by the identifiers, if the player and their friends grant access.
     * @paramLabel identifiedBy
     */
    loadFriends(identifiedBy: Swift.String[]): GameKit.GKPlayer[];
    /**
     * A handler that GameKit calls while authenticating the local player.
     */
    authenticateHandler: (param0: [UIKit.UIViewController, Error])=> void
    /**
     * A Boolean value that indicates whether your game presents the friends request view controller.
     */
    isPresentingFriendRequestViewController: Swift.Bool
    /**
     * Opens the Messages app with a sheet for the player to request friends.
     * @paramLabel from
     */
    presentFriendRequestCreator(from: UIKit.UIViewController): void;
    /**
     * Retrieves all available saved games.
     * @paramLabel completionHandler
     */
    fetchSavedGames(completionHandler: (param0: [GameKit.GKSavedGame[], Error])=> void): void;
    /**
     * Retrieves all available saved games.
     */
    fetchSavedGames(): GameKit.GKSavedGame[];
    /**
     * Saves game data with the specified name.
     * @paramLabel _
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    saveGameData(param1: Foundation.Data, withName: Swift.String, completionHandler: (param0: [GameKit.GKSavedGame, Error])=> void): void;
    /**
     * Saves game data with the specified name.
     * @paramLabel _
     * @paramLabel withName
     */
    saveGameData(param1: Foundation.Data, withName: Swift.String): GameKit.GKSavedGame;
    /**
     * Deletes saved games with the specified filename.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    deleteSavedGames(withName: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Deletes saved games with the specified filename.
     * @paramLabel withName
     */
    deleteSavedGames(withName: Swift.String): void;
    /**
     * Replaces duplicate saved games that use the same filename with one file containing the specified game data.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel completionHandler
     */
    resolveConflictingSavedGames(param1: GameKit.GKSavedGame[], _with: Foundation.Data, completionHandler: (param0: [GameKit.GKSavedGame[], Error])=> void): void;
    /**
     * Replaces duplicate saved games that use the same filename with one file containing the specified game data.
     * @paramLabel _
     * @paramLabel with
     */
    resolveConflictingSavedGames(param1: GameKit.GKSavedGame[], _with: Foundation.Data): GameKit.GKSavedGame[];
}