export * from "./PhotoSize"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * A remote player who the local player running your game can invite and communicate with through Game Center.
 */
export class GKPlayer extends GameKit.GKBasePlayer{
    /**
     * Returns a Boolean value depending on whether the game and Team ID for this player are persistent or unique to this game instance.
     */
    scopedIDsArePersistent(): Swift.Bool;
    /**
     * A unique identifier for a player of the game.
     */
    gamePlayerID: Swift.String
    /**
     * A unique identifier for a player of all the games that you distribute using your developer account.
     */
    teamPlayerID: Swift.String
    /**
     * A string to display for the player. 
     */
    displayName: Swift.String
    /**
     * A string the player chooses to identify themself to other players.
     */
    alias: Swift.String
    /**
     * Creates a guest player with the specified identifier.
     * @paramLabel withIdentifier
     */
    static anonymousGuestPlayer(withIdentifier: Swift.String): GKPlayer;
    /**
     * A developer-created string that identifies a guest player.
     */
    guestIdentifier: Swift.String
    /**
     * A Boolean value that indicates whether the local player can send an invitation to the player.
     */
    isInvitable: Swift.Bool
    constructor();
    /**
     * Loads a photo of the player from Game Center.
     * @paramLabel for
     * @paramLabel withCompletionHandler
     */
    loadPhoto(_for: GameKit.GKPlayer.PhotoSize, withCompletionHandler: (param0: [UIKit.UIImage, Error])=> void): void;
    /**
     * Loads a photo of the player from Game Center.
     * @paramLabel for
     */
    loadPhoto(_for: GameKit.GKPlayer.PhotoSize): UIKit.UIImage;
    /**
     * A Boolean value that indicates whether the player is a friend of the local player.
     */
    isFriend: Swift.Bool
    /**
     * A unique identifier for a player of the game.
     */
    playerID: Swift.String
    /**
     * Loads information about a list of players from Game Center.
     * @paramLabel forIdentifiers
     * @paramLabel withCompletionHandler
     */
    static loadPlayers(forIdentifiers: Swift.String[], withCompletionHandler: (param0: [GameKit.GKPlayer[], Error])=> void): void;
}