import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options for ray intersector mask options.
 */
export class MPSRayMaskOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static primitive: MetalPerformanceShaders.MPSRayMaskOptions
    static instance: MetalPerformanceShaders.MPSRayMaskOptions
}