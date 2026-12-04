import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * An object that directs sound in a cone-shaped curve that extends from a sound source.
 */
export class PHASEConeDirectivityModelParameters extends PHASE.PHASEDirectivityModelParameters{
    /**
     * Creates an object that directs sound in a cone-shaped curve that extends from a sound source.
     * @paramLabel subbandParameters
     */
    constructor(subbandParameters: PHASE.PHASEConeDirectivityModelSubbandParameters[]);
    /**
     * An array of frequencies that describe varying sound emission across the spectrum.
     */
    subbandParameters: PHASE.PHASEConeDirectivityModelSubbandParameters[]
}