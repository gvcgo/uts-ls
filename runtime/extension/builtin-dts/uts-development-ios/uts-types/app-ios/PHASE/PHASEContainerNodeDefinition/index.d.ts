import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A node that plays all its children at the same time.
 */
export class PHASEContainerNodeDefinition extends PHASE.PHASESoundEventNodeDefinition{
    /**
     * Creates a container node with the given name.
     */
    constructor();
    /**
     * Creates a container node.
     */
    static new(): PHASEContainerNodeDefinition;
    /**
     * Creates a container node with the given name.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Adds a sound event node as a child.
     * @paramLabel _
     */
    addSubtree(param1: PHASE.PHASESoundEventNodeDefinition): void;
}