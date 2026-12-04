import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * A game session you can use to save game data, invite other players, and create turn-based and real-time game apps.
 */
export class GKGameSession extends ObjectiveC.NSObject{
    /**
     * A unique identifier for a game session.
     */
    identifier: Swift.String
    /**
     * The title of the game session.
     */
    title: Swift.String
    /**
     * A player object that represents the owner of the game session.
     */
    owner: GameKit.GKCloudPlayer
    /**
     * An array of player objects associated with the game session.
     */
    players: GameKit.GKCloudPlayer[]
    /**
     * The date that the game session was last modified.
     */
    lastModifiedDate: Foundation.Date
    /**
     * The last player to modify the game session.
     */
    lastModifiedPlayer: GameKit.GKCloudPlayer
    /**
     * The maximum number of players allowed to connect to the game session at the same time.
     */
    maxNumberOfConnectedPlayers: Swift.Int
    /**
     * An array containing all of the currently badged players.
     */
    badgedPlayers: GameKit.GKCloudPlayer[]
    /**
     * Creates a new game session inside of an iCloud container.
     * @paramLabel inContainer
     * @paramLabel withTitle
     * @paramLabel maxConnectedPlayers
     * @paramLabel completionHandler
     */
    static createSession(inContainer: Swift.String, withTitle: Swift.String, maxConnectedPlayers: Swift.Int, completionHandler: (param0: [GameKit.GKGameSession, Error])=> void): void;
    /**
     * Creates a new game session inside of an iCloud container.
     * @paramLabel inContainer
     * @paramLabel withTitle
     * @paramLabel maxConnectedPlayers
     */
    static createSession(inContainer: Swift.String, withTitle: Swift.String, maxConnectedPlayers: Swift.Int): GameKit.GKGameSession;
    /**
     * Retrieves all of the game sessions associated with a container.
     * @paramLabel inContainer
     * @paramLabel completionHandler
     */
    static loadSessions(inContainer: Swift.String, completionHandler: (param0: [GameKit.GKGameSession[], Error])=> void): void;
    /**
     * Retrieves all of the game sessions associated with a container.
     * @paramLabel inContainer
     */
    static loadSessions(inContainer: Swift.String): GameKit.GKGameSession[];
    /**
     * Loads a specific game session.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    static load(withIdentifier: Swift.String, completionHandler: (param0: [GameKit.GKGameSession, Error])=> void): void;
    /**
     * Loads a specific game session.
     * @paramLabel withIdentifier
     */
    static load(withIdentifier: Swift.String): GameKit.GKGameSession;
    /**
     * Stops listening to the event listener object.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    static remove(withIdentifier: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Stops listening to the event listener object.
     * @paramLabel withIdentifier
     */
    static remove(withIdentifier: Swift.String): void;
    /**
     * Retrieves the URL used to share a game session.
     * @paramLabel completionHandler
     */
    getShareURL(completionHandler: (param0: [Foundation.URL, Error])=> void): void;
    shareURL(): Foundation.URL;
    /**
     * Retrieves the game data from the current game session.
     * @paramLabel completionHandler
     */
    loadData(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Retrieves the game data from the current game session.
     */
    loadData(): Foundation.Data;
    /**
     * Saves the current game session data.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    save(param1: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sets the connection state for the player.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setConnectionState(param1: GameKit.GKConnectionState, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sets the connection state for the player.
     * @paramLabel _
     */
    setConnectionState(param1: GameKit.GKConnectionState): void;
    /**
     * Retrieves a list of players with the specified connection state.
     * @paramLabel with
     */
    players(_with: GameKit.GKConnectionState): GameKit.GKCloudPlayer[];
    /**
     * Sends the indicated data to all connected players.
     * @paramLabel _
     * @paramLabel with
     * @paramLabel completionHandler
     */
    send(param1: Foundation.Data, _with: GameKit.GKTransportType, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the indicated data to all connected players.
     * @paramLabel _
     * @paramLabel with
     */
    send(param1: Foundation.Data, _with: GameKit.GKTransportType): void;
    /**
     * Sends a message to players in a game session.
     * @paramLabel withLocalizedFormatKey
     * @paramLabel arguments
     * @paramLabel data
     * @paramLabel to
     * @paramLabel badgePlayers
     * @paramLabel completionHandler
     */
    sendMessage(withLocalizedFormatKey: Swift.String, arguments: Swift.String[], data: Foundation.Data, to: GameKit.GKCloudPlayer[], badgePlayers: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a message to players in a game session.
     * @paramLabel withLocalizedFormatKey
     * @paramLabel arguments
     * @paramLabel data
     * @paramLabel to
     * @paramLabel badgePlayers
     */
    sendMessage(withLocalizedFormatKey: Swift.String, arguments: Swift.String[], data: Foundation.Data, to: GameKit.GKCloudPlayer[], badgePlayers: Swift.Bool): void;
    /**
     * Clears the badge from the designated players.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    clearBadge(_for: GameKit.GKCloudPlayer[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Clears the badge from the designated players.
     * @paramLabel for
     */
    clearBadge(_for: GameKit.GKCloudPlayer[]): void;
    constructor();
    /**
     * Adds a new event listener object.
     * @paramLabel listener
     */
    static add(listener: GameKit.GKGameSessionEventListener): void;
    /**
     * Stops listening to the event listener object.
     * @paramLabel listener
     */
    static remove(listener: GameKit.GKGameSessionEventListener): void;
}