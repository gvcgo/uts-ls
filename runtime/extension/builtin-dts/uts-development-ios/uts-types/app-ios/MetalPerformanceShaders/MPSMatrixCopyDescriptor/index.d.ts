import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A description of multiple matrix copy operations.
 */
export class MPSMatrixCopyDescriptor extends ObjectiveC.NSObject{
    /**
     * @paramLabel sourceMatrix
     * @paramLabel destinationMatrix
     * @paramLabel offsets
     */
    constructor(sourceMatrix: MetalPerformanceShaders.MPSMatrix, destinationMatrix: MetalPerformanceShaders.MPSMatrix, offsets: MetalPerformanceShaders.MPSMatrixCopyOffsets);
    /**
     * @paramLabel device
     * @paramLabel count
     */
    constructor(device: Metal.MTLDevice, count: Swift.Int);
    /**
     * @paramLabel _
     * @paramLabel sourceMatrix
     * @paramLabel destinationMatrix
     * @paramLabel offsets
     */
    setCopyOperationAt(param1: Swift.Int, sourceMatrix: MetalPerformanceShaders.MPSMatrix, destinationMatrix: MetalPerformanceShaders.MPSMatrix, offsets: MetalPerformanceShaders.MPSMatrixCopyOffsets): void;
    /**
     * @paramLabel sourceMatrices
     * @paramLabel destinationMatrices
     * @paramLabel offsetVector
     * @paramLabel offset
     */
    constructor(sourceMatrices: MetalPerformanceShaders.MPSMatrix[], destinationMatrices: MetalPerformanceShaders.MPSMatrix[], offsetVector: MetalPerformanceShaders.MPSVector, offset: Swift.Int);
}