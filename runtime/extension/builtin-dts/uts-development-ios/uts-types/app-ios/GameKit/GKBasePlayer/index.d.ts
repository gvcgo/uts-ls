import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * A class that provides common data and methods for the different player objects.
 */
export class GKBasePlayer extends ObjectiveC.NSObject{
    /**
     * A unique identifier for a player.
     */
    playerID: Swift.String
    /**
     * The Game Center profile name for a player.
     */
    displayName: Swift.String
    constructor();
}