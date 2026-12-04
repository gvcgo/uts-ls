import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A specification for a metaparameter defined by a number.
 */
export class PHASENumberMetaParameterDefinition extends PHASE.PHASEMetaParameterDefinition{
    /**
     * Creates a specification for a named metaparameter with the given numeric value and range.
     * @paramLabel value
     * @paramLabel identifier
     */
    constructor(value: Swift.Double, identifier: Swift.String);
    /**
     * Creates a specification for a named metaparameter with the given numeric value and range.
     * @paramLabel value
     */
    constructor(value: Swift.Double);
    /**
     * Creates a specification for a named metaparameter with the given numeric value and range.
     * @paramLabel value
     * @paramLabel minimum
     * @paramLabel maximum
     * @paramLabel identifier
     */
    constructor(value: Swift.Double, minimum: Swift.Double, maximum: Swift.Double, identifier: Swift.String);
    /**
     * Creates a specification for a named metaparameter with the given numeric value and range.
     * @paramLabel value
     * @paramLabel minimum
     * @paramLabel maximum
     */
    constructor(value: Swift.Double, minimum: Swift.Double, maximum: Swift.Double);
    /**
     * The lowest possible number for the value.
     */
    minimum: Swift.Double
    /**
     * The highest possible number for the value.
     */
    maximum: Swift.Double
}