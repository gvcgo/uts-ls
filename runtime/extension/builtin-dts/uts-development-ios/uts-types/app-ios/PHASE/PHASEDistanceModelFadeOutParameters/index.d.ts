import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A distance over which the framework fades out sound.
 */
export class PHASEDistanceModelFadeOutParameters extends ObjectiveC.NSObject{
    /**
     * Creates a distance beyond which sound sources stop playing.
     * @paramLabel cullDistance
     */
    constructor(cullDistance: Swift.Double);
    /**
     * The distance beyond which the framework doesn’t process the sound.
     */
    cullDistance: Swift.Double
}