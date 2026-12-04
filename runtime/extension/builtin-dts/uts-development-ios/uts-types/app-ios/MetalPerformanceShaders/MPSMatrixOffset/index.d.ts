import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A description of row and column offsets into a matrix.
 */
export class MPSMatrixOffset{
    constructor();
    /**
     * @paramLabel rowOffset
     * @paramLabel columnOffset
     */
    constructor(rowOffset: Swift.UInt32, columnOffset: Swift.UInt32);
}