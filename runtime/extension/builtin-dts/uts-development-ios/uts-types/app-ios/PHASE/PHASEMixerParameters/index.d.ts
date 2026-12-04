import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * An object that specifies a mixer for sound events and orients them in 3D space.
 */
export class PHASEMixerParameters extends ObjectiveC.NSObject{
    /**
     * Adds runtime parameters for a spatial mixer.
     * @paramLabel identifier
     * @paramLabel source
     * @paramLabel listener
     */
    addSpatialMixerParameters(identifier: Swift.String, source: PHASE.PHASESource, listener: PHASE.PHASEListener): void;
    /**
     * Adds runtime parameters for an ambient mixer.
     * @paramLabel identifier
     * @paramLabel listener
     */
    addAmbientMixerParameters(identifier: Swift.String, listener: PHASE.PHASEListener): void;
    constructor();
}