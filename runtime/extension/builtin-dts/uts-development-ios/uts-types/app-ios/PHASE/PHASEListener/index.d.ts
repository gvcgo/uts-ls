import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A central point of reference that defines the location within the scene that’s most audible to the user. 
 */
export class PHASEListener extends PHASE.PHASEObject{
    /**
     * Creates a listener with the given engine.
     * @paramLabel engine
     */
    constructor(engine: PHASE.PHASEEngine);
    /**
     * Modifies the volume of all audio playback for the listener's mixers.
     */
    gain: Swift.Double
}