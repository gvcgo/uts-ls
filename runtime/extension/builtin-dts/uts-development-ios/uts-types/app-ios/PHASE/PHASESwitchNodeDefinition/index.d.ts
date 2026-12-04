import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A node that passes invocation to only one of its child nodes.
 */
export class PHASESwitchNodeDefinition extends PHASE.PHASESoundEventNodeDefinition{
    /**
     * Creates a named node that invokes a child node based on the value of the given parameter.
     * @paramLabel switchMetaParameterDefinition
     * @paramLabel identifier
     */
    constructor(switchMetaParameterDefinition: PHASE.PHASEStringMetaParameterDefinition, identifier: Swift.String);
    /**
     * Creates a named node that invokes a child node based on the value of the given parameter.
     * @paramLabel switchMetaParameterDefinition
     */
    constructor(switchMetaParameterDefinition: PHASE.PHASEStringMetaParameterDefinition);
    /**
     * Adds a child node with the given switch value.
     * @paramLabel _
     * @paramLabel switchValue
     */
    addSubtree(param1: PHASE.PHASESoundEventNodeDefinition, switchValue: Swift.String): void;
    /**
     * The meta parameter that holds the name of the child node to invoke.
     */
    switchMetaParameterDefinition: PHASE.PHASEStringMetaParameterDefinition
}