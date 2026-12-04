import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A bitmask that specifies the options you use when compiling a graph.
 */
export class MLCGraphCompilationOptions{
    /**
     * Creates a graph compilation option with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    /**
     * The option to debug layers during graph compilation.
     */
    static debugLayers: MLCompute.MLCGraphCompilationOptions
    /**
     * The option to disable layer fusion during graph compilation.
     */
    static disableLayerFusion: MLCompute.MLCGraphCompilationOptions
    /**
     * The option to link graphs during graph compilation.
     */
    static linkGraphs: MLCompute.MLCGraphCompilationOptions
    /**
     * The option to compute all gradients during graph compilation.
     */
    static computeAllGradients: MLCompute.MLCGraphCompilationOptions
}