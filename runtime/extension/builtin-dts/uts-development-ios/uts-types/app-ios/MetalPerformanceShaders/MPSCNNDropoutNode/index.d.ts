import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a dropout filter.
 */
export class MPSCNNDropoutNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
    /**
     * @paramLabel source
     * @paramLabel keepProbability
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, keepProbability: Swift.Float);
    /**
     * @paramLabel source
     * @paramLabel keepProbability
     * @paramLabel seed
     * @paramLabel maskStrideInPixels
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, keepProbability: Swift.Float, seed: Swift.Int, maskStrideInPixels: Metal.MTLSize);
    keepProbability: Swift.Float
    seed: Swift.Int
    maskStrideInPixels: Metal.MTLSize
}