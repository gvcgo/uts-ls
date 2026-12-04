import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * An object that directs sound in a heart-shaped curve surrounding a sound source.
 */
export class PHASECardioidDirectivityModelParameters extends PHASE.PHASEDirectivityModelParameters{
    /**
     * Creates an object that directs sound in a heart-shaped curve surrounding a sound source.
     * @paramLabel subbandParameters
     */
    constructor(subbandParameters: PHASE.PHASECardioidDirectivityModelSubbandParameters[]);
    /**
     * An array of frequencies that describe varying sound emission across the spectrum.
     */
    subbandParameters: PHASE.PHASECardioidDirectivityModelSubbandParameters[]
}