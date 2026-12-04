import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSAliasingStrategy{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static default: MetalPerformanceShaders.MPSAliasingStrategy
    static shallAlias: MetalPerformanceShaders.MPSAliasingStrategy
    static shallNotAlias: MetalPerformanceShaders.MPSAliasingStrategy
    static aliasingReserved: MetalPerformanceShaders.MPSAliasingStrategy
    static preferTemporaryMemory: MetalPerformanceShaders.MPSAliasingStrategy
    static preferNonTemporaryMemory: MetalPerformanceShaders.MPSAliasingStrategy
}