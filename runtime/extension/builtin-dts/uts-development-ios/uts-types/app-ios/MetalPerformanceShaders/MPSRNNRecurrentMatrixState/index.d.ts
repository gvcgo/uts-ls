import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A class holds all the data that's passed from one sequence iteration of the matrix-based recurrent neural network layer to the next.
 */
export class MPSRNNRecurrentMatrixState extends MetalPerformanceShaders.MPSState{
    /**
     * @paramLabel forLayerIndex
     */
    getRecurrentOutputMatrix(forLayerIndex: Swift.Int): MetalPerformanceShaders.MPSMatrix;
    /**
     * @paramLabel forLayerIndex
     */
    getMemoryCellMatrix(forLayerIndex: Swift.Int): MetalPerformanceShaders.MPSMatrix;
    /**
     * @paramLabel device
     * @paramLabel bufferSize
     */
    constructor(device: Metal.MTLDevice, bufferSize: Swift.Int);
    /**
     * @paramLabel device
     * @paramLabel textureDescriptor
     */
    constructor(device: Metal.MTLDevice, textureDescriptor: Metal.MTLTextureDescriptor);
    /**
     * @paramLabel resource
     */
    constructor(resource: Metal.MTLResource);
    /**
     * @paramLabel device
     * @paramLabel resourceList
     */
    constructor(device: Metal.MTLDevice, resourceList: MetalPerformanceShaders.MPSStateResourceList);
    /**
     * @paramLabel resources
     */
    constructor(resources: Metal.MTLResource[]);
}