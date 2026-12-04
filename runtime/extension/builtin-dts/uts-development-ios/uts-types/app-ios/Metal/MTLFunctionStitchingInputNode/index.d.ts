import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A call graph node that describes an input to the call graph.
 */
export class MTLFunctionStitchingInputNode extends ObjectiveC.NSObject{
    /**
     * The index in the command’s buffer argument table that declares which data to read for this input node.
     */
    argumentIndex: Swift.Int
    /**
     * Creates a new input node.
     * @paramLabel argumentIndex
     */
    constructor(argumentIndex: Swift.Int);
    /**
     * Creates a new input node.
     */
    constructor();
}