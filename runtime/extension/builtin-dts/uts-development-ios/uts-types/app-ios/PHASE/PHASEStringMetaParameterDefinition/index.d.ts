import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A specification for a metaparameter defined by text.
 */
export class PHASEStringMetaParameterDefinition extends PHASE.PHASEMetaParameterDefinition{
    /**
     * Creates a specification for a named textual metaparameter with the given value.
     * @paramLabel value
     * @paramLabel identifier
     */
    constructor(value: Swift.String, identifier: Swift.String);
    /**
     * Creates a specification for a named textual metaparameter with the given value.
     * @paramLabel value
     */
    constructor(value: Swift.String);
}