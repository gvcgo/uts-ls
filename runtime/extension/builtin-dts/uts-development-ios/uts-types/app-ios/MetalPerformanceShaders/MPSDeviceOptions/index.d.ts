import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSDeviceOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static Default: MetalPerformanceShaders.MPSDeviceOptions
    static lowPower: MetalPerformanceShaders.MPSDeviceOptions
    static skipRemovable: MetalPerformanceShaders.MPSDeviceOptions
}