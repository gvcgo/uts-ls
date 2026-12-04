import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A data set that projects sound of a certain frequency outward in the shape of a heart.
 */
export class PHASECardioidDirectivityModelSubbandParameters extends ObjectiveC.NSObject{
    /**
     * Creates a data set that projects sound of a certain frequency outward in the shape of a heart. 
     */
    constructor();
    /**
     * A frequency in the audio spectrum where the pattern and sharpness resonate most.
     */
    frequency: Swift.Double
    /**
     * A shape that determines the direction of sound.
     */
    pattern: Swift.Double
    /**
     * The amount that the shape overlaps with bordering subbands.
     */
    sharpness: Swift.Double
}