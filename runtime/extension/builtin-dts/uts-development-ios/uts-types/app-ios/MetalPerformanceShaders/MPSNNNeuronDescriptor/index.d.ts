import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that specifies properties used by a neuron kernel.
 */
export class MPSNNNeuronDescriptor extends ObjectiveC.NSObject{
    neuronType: MetalPerformanceShaders.MPSCNNNeuronType
    a: Swift.Float
    b: Swift.Float
    c: Swift.Float
    data: Foundation.Data
    /**
     * @paramLabel with
     */
    static cnnNeuronDescriptor(_with: MetalPerformanceShaders.MPSCNNNeuronType): MetalPerformanceShaders.MPSNNNeuronDescriptor;
    /**
     * @paramLabel with
     * @paramLabel a
     */
    static cnnNeuronDescriptor(_with: MetalPerformanceShaders.MPSCNNNeuronType, a: Swift.Float): MetalPerformanceShaders.MPSNNNeuronDescriptor;
    /**
     * @paramLabel with
     * @paramLabel a
     * @paramLabel b
     */
    static cnnNeuronDescriptor(_with: MetalPerformanceShaders.MPSCNNNeuronType, a: Swift.Float, b: Swift.Float): MetalPerformanceShaders.MPSNNNeuronDescriptor;
    /**
     * @paramLabel with
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     */
    static cnnNeuronDescriptor(_with: MetalPerformanceShaders.MPSCNNNeuronType, a: Swift.Float, b: Swift.Float, c: Swift.Float): MetalPerformanceShaders.MPSNNNeuronDescriptor;
    /**
     * @paramLabel with
     * @paramLabel noCopy
     */
    static cnnNeuronPReLUDescriptor(_with: Foundation.Data, noCopy: Swift.Bool): MetalPerformanceShaders.MPSNNNeuronDescriptor;
}