import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A description of matrix copy operations.
 */
export class MPSMatrixCopyOffsets{
    constructor();
    /**
     * @paramLabel sourceRowOffset
     * @paramLabel sourceColumnOffset
     * @paramLabel destinationRowOffset
     * @paramLabel destinationColumnOffset
     */
    constructor(sourceRowOffset: Swift.UInt32, sourceColumnOffset: Swift.UInt32, destinationRowOffset: Swift.UInt32, destinationColumnOffset: Swift.UInt32);
}