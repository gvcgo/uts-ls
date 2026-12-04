import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A placeholder node denoting the per-element weight buffer used by loss and gradient loss kernels.
 */
export class MPSNNLabelsNode extends MetalPerformanceShaders.MPSNNStateNode{
}