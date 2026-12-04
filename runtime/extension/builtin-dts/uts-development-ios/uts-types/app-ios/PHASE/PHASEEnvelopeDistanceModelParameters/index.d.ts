import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * A graph of points and curves that shapes the volume of a sound over distance.
 */
export class PHASEEnvelopeDistanceModelParameters extends PHASE.PHASEDistanceModelParameters{
    /**
     * Creates the distance model parameters with an envelope.
     * @paramLabel envelope
     */
    constructor(envelope: PHASE.PHASEEnvelope);
    /**
     * An envelope that shapes sound dissipation over distance.
     */
    envelope: PHASE.PHASEEnvelope
}