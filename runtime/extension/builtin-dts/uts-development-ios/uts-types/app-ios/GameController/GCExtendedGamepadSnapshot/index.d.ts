import * as ObjectiveC from 'ObjectiveC';
import * as GameController from 'GameController';
import * as Foundation from 'Foundation';

/**
 * A recording of all of the values provided by a 
 object. 
 */
export class GCExtendedGamepadSnapshot extends GameController.GCExtendedGamepad{
    /**
     * Flattens a snapshot into an archivable memory representation.
     */
    snapshotData: Foundation.Data
    /**
     * Initializes a snapshot object associated with a specific controller using a flattened data representation obtained from another snapshot.
     * @paramLabel snapshotData
     */
    constructor(snapshotData: Foundation.Data);
    /**
     * Initializes a snapshot object associated with a specific controller using a flattened data representation obtained from another snapshot.
     * @paramLabel controller
     * @paramLabel snapshotData
     */
    constructor(controller: GameController.GCController, snapshotData: Foundation.Data);
    /**
     * Initializes a snapshot object associated with a specific controller using a flattened data representation obtained from another snapshot.
     */
    constructor();
}