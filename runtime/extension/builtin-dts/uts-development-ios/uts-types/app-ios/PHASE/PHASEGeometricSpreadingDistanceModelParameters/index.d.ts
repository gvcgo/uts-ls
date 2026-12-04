import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object that dissipates sound frequencies over distance.
 */
export class PHASEGeometricSpreadingDistanceModelParameters extends PHASE.PHASEDistanceModelParameters{
    /**
     * Creates the geometric spreading distance model parameters.
     */
    constructor();
    /**
     * A value that fades specific frequencies over a distance.
     */
    rolloffFactor: Swift.Double
}