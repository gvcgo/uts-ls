import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Parameters that define the parts of a division operation.
 */
export class MPSIntegerDivisionParams{
    constructor();
    /**
     * @paramLabel divisor
     * @paramLabel recip
     * @paramLabel addend
     * @paramLabel shift
     */
    constructor(divisor: Swift.UInt16, recip: Swift.UInt16, addend: Swift.UInt16, shift: Swift.UInt16);
}