import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * A base class for parameters that provide audio data to generate sound.
 */
export class PHASEGeneratorParameters extends ObjectiveC.NSObject{
    /**
     * The volume level that the parameters define.
     */
    gain: Swift.Double
    /**
     * The playback speed that the parameters define.
     */
    rate: Swift.Double
    constructor();
}