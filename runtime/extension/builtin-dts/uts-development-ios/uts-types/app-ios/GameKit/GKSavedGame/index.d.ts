import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that represents a file containing saved game data.
 */
export class GKSavedGame extends ObjectiveC.NSObject{
    /**
     * The name of the saved game.
     */
    name: Swift.String
    /**
     * The name of the device that the player used to save the game.
     */
    deviceName: Swift.String
    /**
     * The date when you saved the game data or modified it.
     */
    modificationDate: Foundation.Date
    /**
     * Loads the game data from the file.
     * @paramLabel completionHandler
     */
    loadData(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Loads the game data from the file.
     */
    loadData(): Foundation.Data;
    constructor();
}