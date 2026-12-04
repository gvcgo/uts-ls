import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A graph of layers you use to build a training or inference graph.
 */
export class MLCGraph extends ObjectiveC.NSObject{
    /**
     * The device you’ll use for compiling and executing a graph.
     */
    device: MLCompute.MLCDevice
    /**
     * An array that contains the layers in the graph.
     */
    layers: MLCompute.MLCLayer[]
    /**
     * A DOT representation of the graph.
     */
    summarizedDOTDescription: Swift.String
    /**
     * Adds the layer, sources, and loss labels tensors that you specify to the graph.
     * @paramLabel with
     * @paramLabel source
     */
    node(_with: MLCompute.MLCLayer, source: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Adds the layer, sources, and loss labels tensors that you specify to the graph.
     * @paramLabel with
     * @paramLabel sources
     */
    node(_with: MLCompute.MLCLayer, sources: MLCompute.MLCTensor[]): MLCompute.MLCTensor;
    /**
     * Adds the layer, sources, and loss labels tensors that you specify to the graph.
     * @paramLabel with
     * @paramLabel sources
     * @paramLabel disableUpdate
     */
    node(_with: MLCompute.MLCLayer, sources: MLCompute.MLCTensor[], disableUpdate: Swift.Bool): MLCompute.MLCTensor;
    /**
     * Adds the layer, sources, and loss labels tensors that you specify to the graph.
     * @paramLabel with
     * @paramLabel sources
     * @paramLabel lossLabels
     */
    node(_with: MLCompute.MLCLayer, sources: MLCompute.MLCTensor[], lossLabels: MLCompute.MLCTensor[]): MLCompute.MLCTensor;
    /**
     * Adds a new split layer to the graph using the source tensor, lengths of each split section, and dimension to split the source tensor that you specify.
     * @paramLabel source
     * @paramLabel splitCount
     * @paramLabel dimension
     */
    split(source: MLCompute.MLCTensor, splitCount: Swift.Int, dimension: Swift.Int): MLCompute.MLCTensor[];
    /**
     * Adds a new concatenation layer to the graph using the source tensors and concatenation dimension you specify.
     * @paramLabel sources
     * @paramLabel dimension
     */
    concatenate(sources: MLCompute.MLCTensor[], dimension: Swift.Int): MLCompute.MLCTensor;
    /**
     * Adds a scatter layer to the graph.
     * @paramLabel withDimension
     * @paramLabel source
     * @paramLabel indices
     * @paramLabel copyFrom
     * @paramLabel reductionType
     */
    scatter(withDimension: Swift.Int, source: MLCompute.MLCTensor, indices: MLCompute.MLCTensor, copyFrom: MLCompute.MLCTensor, reductionType: MLCompute.MLCReductionType): MLCompute.MLCTensor;
    /**
     * Adds a gather layer to the graph using the source tensor, dimension along which to index, and the indices you specify.
     * @paramLabel withDimension
     * @paramLabel source
     * @paramLabel indices
     */
    gather(withDimension: Swift.Int, source: MLCompute.MLCTensor, indices: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Associates the given data with the input tensors, and if the device is a GPU, also copies the data to the device memory.
     * @paramLabel _
     * @paramLabel forInputs
     * @paramLabel to
     * @paramLabel batchSize
     * @paramLabel synchronous
     */
    bindAndWriteData(param1: , forInputs: , to: MLCompute.MLCDevice, batchSize: Swift.Int, synchronous: Swift.Bool): Swift.Bool;
    /**
     * Associates the given data with the input tensors, and if the device is a GPU, also copies the data to the device memory.
     * @paramLabel _
     * @paramLabel forInputs
     * @paramLabel to
     * @paramLabel synchronous
     */
    bindAndWriteData(param1: , forInputs: , to: MLCompute.MLCDevice, synchronous: Swift.Bool): Swift.Bool;
    /**
     * Gets the source tensors for a layer in the training graph.
     * @paramLabel for
     */
    sourceTensors(_for: MLCompute.MLCLayer): MLCompute.MLCTensor[];
    /**
     * Gets the result tensors for a layer in the training graph.
     * @paramLabel for
     */
    resultTensors(_for: MLCompute.MLCLayer): MLCompute.MLCTensor[];
    constructor();
    /**
     * Adds a new split layer to the graph using the source tensor, lengths of each split section, and dimension to split the source tensor that you specify.
     * @paramLabel source
     * @paramLabel splitSectionLengths
     * @paramLabel dimension
     */
    split(source: MLCompute.MLCTensor, splitSectionLengths: Swift.Int[], dimension: Swift.Int): MLCompute.MLCTensor[];
    /**
     * Adds a new reshape layer to the graph using the shape and source tensor you specify.
     * @paramLabel shape
     * @paramLabel source
     */
    reshape(shape: Swift.Int[], source: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Adds a new transpose layer to the graph using the dimensions and source tensor you specify.
     * @paramLabel dimensions
     * @paramLabel source
     */
    transpose(dimensions: Swift.Int[], source: MLCompute.MLCTensor): MLCompute.MLCTensor;
}