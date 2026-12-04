import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * The object representing the currently signed-in iCloud user.
 */
export class GKCloudPlayer extends GameKit.GKBasePlayer{
    /**
     * Returns player information for the currently signed-in player.
     * @paramLabel forContainer
     * @paramLabel completionHandler
     */
    static getCurrentSignedInPlayer(forContainer: Swift.String, completionHandler: (param0: [GameKit.GKCloudPlayer, Error])=> void): void;
    /**
     * @paramLabel forContainer
     */
    static currentSignedInPlayer(forContainer: Swift.String): GameKit.GKCloudPlayer;
    constructor();
}