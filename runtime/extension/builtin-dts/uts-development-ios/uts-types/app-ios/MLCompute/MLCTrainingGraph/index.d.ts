import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A training graph that you create from one or more graph objects plus additional layers you add directly to the training graph.
 */
export class MLCTrainingGraph extends MLCompute.MLCGraph{
    /**
     * The optimizer to use with the training graph.
     */
    optimizer: MLCompute.MLCOptimizer
    /**
     * The device memory size in bytes for all intermediate tensors for forward, gradient passes, and optimizer updates for all layers in the training graph.
     */
    deviceMemorySize: Swift.Int
    /**
     * Creates a training graph with the layers from the graph objects, loss layer, and optimizer you specify.
     * @paramLabel graphObjects
     * @paramLabel lossLayer
     * @paramLabel optimizer
     */
    constructor(graphObjects: MLCompute.MLCGraph[], lossLayer: MLCompute.MLCLayer, optimizer: MLCompute.MLCOptimizer);
    /**
     * Adds the inputs, loss labels, and loss label weights that you specify to the training graph.
     * @paramLabel _
     * @paramLabel lossLabels
     */
    addInputs(param1: , lossLabels: ): Swift.Bool;
    /**
     * Adds the inputs, loss labels, and loss label weights that you specify to the training graph.
     * @paramLabel _
     * @paramLabel lossLabels
     * @paramLabel lossLabelWeights
     */
    addInputs(param1: , lossLabels: , lossLabelWeights: ): Swift.Bool;
    /**
     * Adds the outputs to the training graph you specify.
     * @paramLabel _
     */
    addOutputs(param1: ): Swift.Bool;
    /**
     * Adds the tensors that you specify, to indicate which contributions the graph excludes when computing gradients during gradient pass.
     * @paramLabel for
     */
    stopGradient(_for: MLCompute.MLCTensor[]): Swift.Bool;
    /**
     * Compiles the training graph for the options, device, and input tensors you specify.
     * @paramLabel options
     * @paramLabel device
     */
    compile(options: MLCompute.MLCGraphCompilationOptions, device: MLCompute.MLCDevice): Swift.Bool;
    /**
     * Compiles the training graph for the options, device, and input tensors you specify.
     * @paramLabel options
     * @paramLabel device
     * @paramLabel inputTensors
     * @paramLabel inputTensorsData
     */
    compile(options: MLCompute.MLCGraphCompilationOptions, device: MLCompute.MLCDevice, inputTensors: , inputTensorsData: ): Swift.Bool;
    /**
     * Compiles the optimizer to use with a training graph you specify.
     * @paramLabel _
     */
    compileOptimizer(param1: MLCompute.MLCOptimizer): Swift.Bool;
    /**
     * Links the training graphs you specify.
     * @paramLabel with
     */
    link(_with: MLCompute.MLCTrainingGraph[]): Swift.Bool;
    /**
     * Gets the gradient tensor for the input tensor you specify.
     * @paramLabel forInput
     */
    gradientTensor(forInput: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Gets the source gradient tensors for the layer in the training graph you specify.
     * @paramLabel for
     */
    sourceGradientTensors(_for: MLCompute.MLCLayer): MLCompute.MLCTensor[];
    /**
     * Gets the result gradient tensors for the layer in the training graph you specify.
     * @paramLabel for
     */
    resultGradientTensors(_for: MLCompute.MLCLayer): MLCompute.MLCTensor[];
    /**
     * Gets the gradient data for the trainable parameter and associated layer you specify.
     * @paramLabel forParameter
     * @paramLabel layer
     */
    gradientData(forParameter: MLCompute.MLCTensor, layer: MLCompute.MLCLayer): Foundation.Data;
    /**
     * Allocates an entry for a gradient for the result tensor you specify.
     * @paramLabel for
     */
    allocateUserGradient(_for: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Executes the training graph with the input data, output data, batch size, execution options, and completion handler that you specify.
     * @paramLabel inputsData
     * @paramLabel lossLabelsData
     * @paramLabel lossLabelWeightsData
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    execute(inputsData: , lossLabelsData: , lossLabelWeightsData: , batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the training graph with the input data, output data, batch size, execution options, and completion handler that you specify.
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
     * Executes the forward pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    executeForward(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the forward pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel outputsData
     * @paramLabel completionHandler
     */
    executeForward(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, outputsData: , completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the gradient pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel completionHandler
     */
    executeGradient(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the gradient pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel outputsData
     * @paramLabel completionHandler
     */
    executeGradient(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, outputsData: , completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Executes the optimizer update pass of the training graph with the execution options you specify.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    executeOptimizerUpdate(options: MLCompute.MLCExecutionOptions, completionHandler: (param0: [MLCompute.MLCTensor, Error, Swift.Double])=> void): Swift.Bool;
    /**
     * Synchronizes updates from device memory.
     */
    synchronizeUpdates(): void;
    /**
     * Sets the input tensor parameters, which the optimizer then updates.
     * @paramLabel _
     */
    setTrainingTensorParameters(param1: MLCompute.MLCTensorParameter[]): Swift.Bool;
    /**
     * Associates the optimizer and device data you specify along with the tensor.
     * @paramLabel _
     * @paramLabel deviceData
     * @paramLabel with
     */
    bindOptimizerData(param1: MLCompute.MLCTensorData[], deviceData: MLCompute.MLCTensorOptimizerDeviceData[], _with: MLCompute.MLCTensor): Swift.Bool;
    /**
     * Creates a training graph with the layers from the graph objects, loss layer, and optimizer you specify.
     */
    constructor();
    /**
     * Executes the forward pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel outputsData
     */
    executeForward(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, outputsData: ): [MLCompute.MLCTensor, Swift.Double];
    /**
     * Executes the gradient pass of the training graph with the batch size, execution options, and output data you specify.
     * @paramLabel batchSize
     * @paramLabel options
     * @paramLabel outputsData
     */
    executeGradient(batchSize: Swift.Int, options: MLCompute.MLCExecutionOptions, outputsData: ): Swift.Double;
    /**
     * Executes the optimizer update pass of the training graph with the execution options you specify.
     * @paramLabel options
     */
    executeOptimizerUpdate(options: MLCompute.MLCExecutionOptions): Swift.Double;
}