import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A kernel for computing the top-K values and their corresponding indices in a matrix.
 */
export class MPSMatrixFindTopK extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    sourceRows: Swift.Int
    sourceColumns: Swift.Int
    indexOffset: Swift.Int
    numberOfTopKValues: Swift.Int
    /**
     * @paramLabel device
     * @paramLabel numberOfTopKValues
     */
    constructor(device: Metal.MTLDevice, numberOfTopKValues: Swift.Int);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputMatrix
     * @paramLabel resultIndexMatrix
     * @paramLabel resultValueMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, resultIndexMatrix: MetalPerformanceShaders.MPSMatrix, resultValueMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixFindTopK;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}