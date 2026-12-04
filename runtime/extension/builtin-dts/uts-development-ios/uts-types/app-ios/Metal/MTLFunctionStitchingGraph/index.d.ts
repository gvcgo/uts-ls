import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A description of a new stitched function.
 */
export class MTLFunctionStitchingGraph extends ObjectiveC.NSObject{
    /**
     * The name of the new stitched function.
     */
    functionName: Swift.String
    /**
     * The nodes in the function’s call graph.
     */
    nodes: Metal.MTLFunctionStitchingFunctionNode[]
    /**
     * The node with the output that’s the output of the new stitched function.
     */
    outputNode: Metal.MTLFunctionStitchingFunctionNode
    /**
     * A list of attributes to configure how the Metal device object generates the new stitched function.
     */
    attributes: Metal.MTLFunctionStitchingAttribute[]
    /**
     * Creates a description of a new function call graph.
     * @paramLabel functionName
     * @paramLabel nodes
     * @paramLabel outputNode
     * @paramLabel attributes
     */
    constructor(functionName: Swift.String, nodes: Metal.MTLFunctionStitchingFunctionNode[], outputNode: Metal.MTLFunctionStitchingFunctionNode, attributes: Metal.MTLFunctionStitchingAttribute[]);
    /**
     * Creates a description of a new function call graph.
     */
    constructor();
}