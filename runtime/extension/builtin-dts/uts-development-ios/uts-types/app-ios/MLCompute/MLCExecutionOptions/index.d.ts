import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A bitmask that specifies the options you use when executing a graph.
 */
export class MLCExecutionOptions{
    /**
     * Creates an execution option with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    /**
     * The option to skip writing input data to device memory.
     */
    static skipWritingInputDataToDevice: MLCompute.MLCExecutionOptions
    /**
     * The option to execute the graph synchronously.
     */
    static synchronous: MLCompute.MLCExecutionOptions
    /**
     * The option to return profiling information in the callback before returning from execution.
     */
    static profiling: MLCompute.MLCExecutionOptions
    /**
     * The option to execute the forward pass for inference only.
     */
    static forwardForInference: MLCompute.MLCExecutionOptions
    /**
     * The option to enable additional per-layer profiling information using signposts.
     */
    static perLayerProfiling: MLCompute.MLCExecutionOptions
}