import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that control how graph nodes are trained.
 */
export class MPSNNTrainingStyle{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static UpdateDeviceNone: MetalPerformanceShaders.MPSNNTrainingStyle
    static updateDeviceCPU: MetalPerformanceShaders.MPSNNTrainingStyle
    static updateDeviceGPU: MetalPerformanceShaders.MPSNNTrainingStyle
}