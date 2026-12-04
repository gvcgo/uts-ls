import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A class that can perform multiple matrix copy operations. 
 */
export class MPSMatrixCopy extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     * @paramLabel copyRows
     * @paramLabel copyColumns
     * @paramLabel sourcesAreTransposed
     * @paramLabel destinationsAreTransposed
     */
    constructor(device: Metal.MTLDevice, copyRows: Swift.Int, copyColumns: Swift.Int, sourcesAreTransposed: Swift.Bool, destinationsAreTransposed: Swift.Bool);
    copyRows: Swift.Int
    copyColumns: Swift.Int
    sourcesAreTransposed: Swift.Bool
    destinationsAreTransposed: Swift.Bool
    /**
     * @paramLabel commandBuffer
     * @paramLabel copyDescriptor
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, copyDescriptor: MetalPerformanceShaders.MPSMatrixCopyDescriptor): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel copyDescriptor
     * @paramLabel rowPermuteIndices
     * @paramLabel rowPermuteOffset
     * @paramLabel columnPermuteIndices
     * @paramLabel columnPermuteOffset
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, copyDescriptor: MetalPerformanceShaders.MPSMatrixCopyDescriptor, rowPermuteIndices: MetalPerformanceShaders.MPSVector, rowPermuteOffset: Swift.Int, columnPermuteIndices: MetalPerformanceShaders.MPSVector, columnPermuteOffset: Swift.Int): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}