import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * The configuration object you use to create the LSTM layer.
 */
export class MLCLSTMDescriptor extends ObjectiveC.NSObject{
    /**
     * The number of expected features in the input.
     */
    inputSize: Swift.Int
    /**
     * The number of features in the hidden state.
     */
    hiddenSize: Swift.Int
    /**
     * The number of recurrent layers.
     */
    layerCount: Swift.Int
    /**
     * A Boolean that indicates whether you use bias weights.
     */
    usesBiases: Swift.Bool
    /**
     * A Boolean that indicates whether the input and output shape is batch first.
     */
    batchFirst: Swift.Bool
    /**
     * A Boolean that indicates whether the layer is bidirectional.
     */
    isBidirectional: Swift.Bool
    /**
     * A Boolean that indicates whether the layer returns output for all sequences.
     */
    returnsSequences: Swift.Bool
    /**
     * The dropout probability.
     */
    dropout: Swift.Float
    /**
     * The mode that indicates whether the layer produces a single result tensor or three result tensors — final output, last hidden state, and the cell state.
     */
    resultMode: MLCompute.MLCLSTMResultMode
    /**
     * Creates a descriptor with the number of features and layers, dropout, and options for use of biases, batch order, return sequences, bidirectionality, and expected tensors you specify.
     * @paramLabel inputSize
     * @paramLabel hiddenSize
     * @paramLabel layerCount
     */
    constructor(inputSize: Swift.Int, hiddenSize: Swift.Int, layerCount: Swift.Int);
    /**
     * Creates a descriptor with the number of features and layers, dropout, and options for use of biases, batch order, return sequences, bidirectionality, and expected tensors you specify.
     * @paramLabel inputSize
     * @paramLabel hiddenSize
     * @paramLabel layerCount
     * @paramLabel usesBiases
     * @paramLabel isBidirectional
     * @paramLabel dropout
     */
    constructor(inputSize: Swift.Int, hiddenSize: Swift.Int, layerCount: Swift.Int, usesBiases: Swift.Bool, isBidirectional: Swift.Bool, dropout: Swift.Float);
    /**
     * Creates a descriptor with the number of features and layers, dropout, and options for use of biases, batch order, return sequences, bidirectionality, and expected tensors you specify.
     * @paramLabel inputSize
     * @paramLabel hiddenSize
     * @paramLabel layerCount
     * @paramLabel usesBiases
     * @paramLabel batchFirst
     * @paramLabel isBidirectional
     * @paramLabel dropout
     */
    constructor(inputSize: Swift.Int, hiddenSize: Swift.Int, layerCount: Swift.Int, usesBiases: Swift.Bool, batchFirst: Swift.Bool, isBidirectional: Swift.Bool, dropout: Swift.Float);
    /**
     * Creates a descriptor with the number of features and layers, dropout, and options for use of biases, batch order, return sequences, bidirectionality, and expected tensors you specify.
     * @paramLabel inputSize
     * @paramLabel hiddenSize
     * @paramLabel layerCount
     * @paramLabel usesBiases
     * @paramLabel batchFirst
     * @paramLabel isBidirectional
     * @paramLabel returnsSequences
     * @paramLabel dropout
     */
    constructor(inputSize: Swift.Int, hiddenSize: Swift.Int, layerCount: Swift.Int, usesBiases: Swift.Bool, batchFirst: Swift.Bool, isBidirectional: Swift.Bool, returnsSequences: Swift.Bool, dropout: Swift.Float);
    /**
     * Creates a descriptor with the number of features and layers, dropout, and options for use of biases, batch order, return sequences, bidirectionality, and expected tensors you specify.
     * @paramLabel inputSize
     * @paramLabel hiddenSize
     * @paramLabel layerCount
     * @paramLabel usesBiases
     * @paramLabel batchFirst
     * @paramLabel isBidirectional
     * @paramLabel returnsSequences
     * @paramLabel dropout
     * @paramLabel resultMode
     */
    constructor(inputSize: Swift.Int, hiddenSize: Swift.Int, layerCount: Swift.Int, usesBiases: Swift.Bool, batchFirst: Swift.Bool, isBidirectional: Swift.Bool, returnsSequences: Swift.Bool, dropout: Swift.Float, resultMode: MLCompute.MLCLSTMResultMode);
}