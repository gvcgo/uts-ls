import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * An inference graph created from one or more MLCGraph instances plus additional layers added directly to the inference graph.
 */
export class MLCInferenceGraph extends MLCompute.MLCGraph{
    /**
     * The device memory size in bytes for all intermediate tensors in the inference graph.
     */
    deviceMemorySize: Swift.Int
    /**
     * Creates an inference graph with the layers from the graph objects you specify.
     * @paramLabel graphObjects
     */
    constructor(graphObjects: MLCompute.MLCGraph[]);
    /**
     * Adds the inputs, loss labels, and loss label weights that you specify to the inference graph.
     * @paramLabel _
     */
    addInputs(param1: ): Swift.Bool;
    /**
     * Adds the inputs, loss labels, and loss label weights that you specify to the inference graph.
     * @paramLabel _
     * @paramLabel lossLabels
     * @paramLabel lossLabelWeights
     */
    addInputs(param1: , lossLabels: , lossLabelWeights: ): Swift.Bool;
    /**
     * Adds the outputs you specify to the inference graph.
     * @paramLabel _
     */
    addOutputs(param1: ): Swift.Bool;
    /**
     * Compiles the inference graph for the options, device, and input tensors you specify.
     * @paramLabel options
     * @paramLabel device
     */
    compile(options: MLCompute.MLCGraphCompilationOptions, device: MLCompute.MLCDevice): Swift.Bool;
    /**
     * Compiles the inference graph for the options, device, and input tensors you specify.
     * @paramLabel options
     * @paramLabel device
     * @paramLabel inputTensors
     * @paramLabel inputTensorsData
     */
    compile(options: MLCompute.MLCGraphCompilationOptions, device: MLCompute.MLCDevice, inputTensors: , inputTensorsData: ): Swift.Bool;
    /**
     * Links the inference graphs you specify.
     * @paramLabel with
     */
    link(_with: MLCompute.MLCInferenceGraph[]): Swift.Bool;
    /**
     * Executes the inference graph with the input and output data, batch size, and execution options you specify.
     * @paramLabel inputsData
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    execute(inputsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the inference graph with the input and output data, batch size, and execution options you specify.
     * @paramLabel inputsData
     * @paramLabel outputsData
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    execute(inputsData: , outputsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the inference graph with the input and output data, batch size, and execution options you specify.
     * @paramLabel inputsData
     * @paramLabel lossLabelsData
     * @paramLabel lossLabelWeightsData
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    execute(inputsData: , lossLabelsData: , lossLabelWeightsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the inference graph with the input and output data, batch size, and execution options you specify.
     * @paramLabel inputsData
     * @paramLabel lossLabelsData
     * @paramLabel lossLabelWeightsData
     * @paramLabel outputsData
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    execute(inputsData: , lossLabelsData: , lossLabelWeightsData: , outputsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Creates an inference graph with the layers from the graph objects you specify.
     */
    constructor();
    /**
     * Executes the inference graph with the input and output data, batch size, and execution options you specify.
     * @paramLabel inputsData
     * @paramLabel lossLabelsData
     * @paramLabel lossLabelWeightsData
     * @paramLabel outputsData
     * @paramLabel batchSize
     * @paramLabel options
     */
    execute(inputsData: , lossLabelsData: , lossLabelWeightsData: , outputsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions): [MLCompute.MLCTensor, Swift.Double];
}