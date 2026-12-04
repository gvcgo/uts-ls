import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNNGramMatrixCalculationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    alpha: Swift.Float
    propertyCallBack: MetalPerformanceShaders.MPSNNGramMatrixCallback
    /**
     * @paramLabel source
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode);
    /**
     * @paramLabel source
     * @paramLabel alpha
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, alpha: Swift.Float);
}