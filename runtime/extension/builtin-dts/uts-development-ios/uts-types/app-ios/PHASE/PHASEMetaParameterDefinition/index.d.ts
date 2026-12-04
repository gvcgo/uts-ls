import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * A specification for a named parameter with a constant value.
 */
export class PHASEMetaParameterDefinition extends PHASE.PHASEDefinition{
    /**
     * A constant value for the parameter definition.
     */
    value: any
}