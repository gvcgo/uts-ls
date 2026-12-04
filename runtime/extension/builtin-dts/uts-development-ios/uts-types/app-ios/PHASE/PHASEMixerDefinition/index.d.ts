import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * An object to initialize a mixer with a given configuration.
 */
export class PHASEMixerDefinition extends PHASE.PHASEDefinition{
    /**
     * The mixer's volume.
     */
    gain: Swift.Double
    /**
     * A template for a parameter that changes the mixer’s volume gradually over a period of time.
     */
    gainMetaParameterDefinition: PHASE.PHASENumberMetaParameterDefinition
}