import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A call graph node that describes a function call and its inputs.
 */
export class MTLFunctionStitchingFunctionNode extends ObjectiveC.NSObject{
    /**
     * The name of the function to call.
     */
    name: Swift.String
    /**
     * An ordered list of the nodes that provide the function’s arguments.
     */
    arguments: Metal.MTLFunctionStitchingNode[]
    /**
     * The list of nodes that must execute before executing the node.
     */
    controlDependencies: Metal.MTLFunctionStitchingFunctionNode[]
    /**
     * Creates a new function node.
     * @paramLabel name
     * @paramLabel arguments
     * @paramLabel controlDependencies
     */
    constructor(name: Swift.String, arguments: Metal.MTLFunctionStitchingNode[], controlDependencies: Metal.MTLFunctionStitchingFunctionNode[]);
    /**
     * Creates a new function node.
     */
    constructor();
}