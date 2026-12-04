import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * An object that combines multiple audio signals into a single signal.
 */
export class PHASEMixer extends ObjectiveC.NSObject{
    /**
     * A unique name for the mixer.
     */
    identifier: Swift.String
    /**
     * The mixer's volume.
     */
    gain: Swift.Double
    /**
     * A parameter that changes the mixer's volume gradually over a period of time.
     */
    gainMetaParameter: PHASE.PHASEMetaParameter
}