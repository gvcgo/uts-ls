import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A sound event node that invokes one of its child nodes at random.
 */
export class PHASERandomNodeDefinition extends PHASE.PHASESoundEventNodeDefinition{
    /**
     * Creates a random node with the name you specify.
     */
    constructor();
    /**
     * Creates a random node with the name you specify.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Adds a node tree that’s one of the random-selection options.
     * @paramLabel _
     * @paramLabel weight
     */
    addSubtree(param1: PHASE.PHASESoundEventNodeDefinition, weight: Foundation.NSNumber): void;
    /**
     * The length of the unique selection queue.
     */
    uniqueSelectionQueueLength: Swift.Int
}