import * as ObjectiveC from 'ObjectiveC';
import * as PHASE from 'PHASE';

/**
 * A base class for sound event nodes that connect to form a node hierarchy.
 */
export class PHASESoundEventNodeDefinition extends PHASE.PHASEDefinition{
    /**
     * An array of child sound event nodes. 
     */
    children: PHASE.PHASESoundEventNodeDefinition[]
}