import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that describe how an acceleration structure will be used.
 */
export class MPSAccelerationStructureUsage{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Option that enables support for refitting the acceleration structure after it has been built.
     */
    static refit: MetalPerformanceShaders.MPSAccelerationStructureUsage
    /**
     * Option indicating that the acceleration structure will be rebuilt frequently.
     */
    static frequentRebuild: MetalPerformanceShaders.MPSAccelerationStructureUsage
    static preferGPUBuild: MetalPerformanceShaders.MPSAccelerationStructureUsage
    static preferCPUBuild: MetalPerformanceShaders.MPSAccelerationStructureUsage
}