import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';
import * as Swift from 'Swift';

/**
 * A metaparameter defined by a number that can change over time.
 */
export class PHASENumberMetaParameter extends PHASE.PHASEMetaParameter{
    /**
     * The lowest possible number for the value.
     */
    minimum: Swift.Double
    /**
     * The highest possible number for the value.
     */
    maximum: Swift.Double
    /**
     * Sets the value gradually over the given amount of time.
     * @paramLabel value
     * @paramLabel duration
     */
    fade(value: Swift.Double, duration: Swift.Double): void;
}