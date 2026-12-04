import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * The data object you use throughout the framework.
 */
export class MLCTensor extends ObjectiveC.NSObject{
    /**
     * A number that uniquely identifies the tensor, which the framework assigns when it creates a tensor.
     */
    tensorID: Swift.Int
    /**
     * The configuration object you use to create a tensor.
     */
    descriptor: MLCompute.MLCTensorDescriptor
    /**
     * The tensor data.
     */
    data: Foundation.Data
    /**
     * A string that identifes this tensor.
     */
    label: Swift.String
    /**
     * The device associated with this tensor.
     */
    device: MLCompute.MLCDevice
    /**
     * An array that contains optimizer buffers you specify when you create a tensor parameter.
     */
    optimizerData: MLCompute.MLCTensorData[]
    /**
     * An array that contains the device optimizer buffers you specify.
     */
    optimizerDeviceData: MLCompute.MLCTensorOptimizerDeviceData[]
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCTensorDescriptor);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel descriptor
     * @paramLabel randomInitializerType
     */
    constructor(descriptor: MLCompute.MLCTensorDescriptor, randomInitializerType: MLCompute.MLCRandomInitializerType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel descriptor
     * @paramLabel fillWithData
     */
    constructor(descriptor: MLCompute.MLCTensorDescriptor, fillWithData: Foundation.NSNumber);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel descriptor
     * @paramLabel data
     */
    constructor(descriptor: MLCompute.MLCTensorDescriptor, data: MLCompute.MLCTensorData);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel fillWithData
     * @paramLabel dataType
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, fillWithData: Swift.Float, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel randomInitializerType
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, randomInitializerType: MLCompute.MLCRandomInitializerType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel data
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, data: MLCompute.MLCTensorData);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel data
     * @paramLabel dataType
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, data: MLCompute.MLCTensorData, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel sequenceLength
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     */
    constructor(sequenceLength: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel sequenceLength
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel randomInitializerType
     */
    constructor(sequenceLength: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, randomInitializerType: MLCompute.MLCRandomInitializerType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel sequenceLength
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel data
     */
    constructor(sequenceLength: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, data: MLCompute.MLCTensorData);
    /**
     * A Boolean that indicates whether a tensor contains NaN or INF values.
     */
    hasValidNumerics: Swift.Bool
    /**
     * Synchronizes the data in host memory.
     */
    synchronizeData(): Swift.Bool;
    /**
     * Synchronizes the optimizer data in host memory.
     */
    synchronizeOptimizerData(): Swift.Bool;
    /**
     * Copies tensor data from device memory to user-specified memory.
     * @paramLabel toBytes
     * @paramLabel length
     * @paramLabel synchronizeWithDevice
     */
    copyDataFromDeviceMemory(toBytes: Swift.UnsafeMutableRawPointer, length: Swift.Int, synchronizeWithDevice: Swift.Bool): Swift.Bool;
    /**
     * Associates the given data to the tensor, and if the device is a GPU, also copies the data to the device memory.
     * @paramLabel _
     * @paramLabel to
     */
    bindAndWriteData(param1: MLCompute.MLCTensorData, to: MLCompute.MLCDevice): Swift.Bool;
    /**
     * Associates the optimizer and device data buffers you specify to the tensor.
     * @paramLabel _
     * @paramLabel deviceData
     */
    bindOptimizerData(param1: MLCompute.MLCTensorData[], deviceData: MLCompute.MLCTensorOptimizerDeviceData[]): Swift.Bool;
    /**
     * Converts a 32-bit floating-point tensor with the scale and bias you specify.
     * @paramLabel to
     * @paramLabel scale
     * @paramLabel bias
     */
    quantized(to: MLCompute.MLCDataType, scale: Swift.Float, bias: Swift.Int): MLCompute.MLCTensor;
    /**
     * Converts a 32-bit floating-point tensor with the scale and bias you specify.
     * @paramLabel to
     * @paramLabel scale
     * @paramLabel bias
     * @paramLabel axis
     */
    quantized(to: MLCompute.MLCDataType, scale: MLCompute.MLCTensor, bias: MLCompute.MLCTensor, axis: Swift.Int): MLCompute.MLCTensor;
    /**
     * Converts a tensor you quantize to a 32-bit floating-point tensor. 
     * @paramLabel to
     * @paramLabel scale
     * @paramLabel zeroPoint
     */
    dequantized(to: MLCompute.MLCDataType, scale: MLCompute.MLCTensor, zeroPoint: MLCompute.MLCTensor): MLCompute.MLCTensor;
    /**
     * Converts a tensor you quantize to a 32-bit floating-point tensor. 
     * @paramLabel to
     * @paramLabel scale
     * @paramLabel bias
     * @paramLabel axis
     */
    dequantized(to: MLCompute.MLCDataType, scale: MLCompute.MLCTensor, bias: MLCompute.MLCTensor, axis: Swift.Int): MLCompute.MLCTensor;
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel shape
     */
    constructor(shape: Swift.Int[]);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel shape
     * @paramLabel randomInitializerType
     */
    constructor(shape: Swift.Int[], randomInitializerType: MLCompute.MLCRandomInitializerType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(shape: Swift.Int[], dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel shape
     * @paramLabel data
     * @paramLabel dataType
     */
    constructor(shape: Swift.Int[], data: MLCompute.MLCTensorData, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel shape
     * @paramLabel fillWithData
     * @paramLabel dataType
     */
    constructor(shape: Swift.Int[], fillWithData: Foundation.NSNumber, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel sequenceLengths
     * @paramLabel sortedSequences
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel randomInitializerType
     */
    constructor(sequenceLengths: Swift.Int[], sortedSequences: Swift.Bool, featureChannelCount: Swift.Int, batchSize: Swift.Int, randomInitializerType: MLCompute.MLCRandomInitializerType);
    /**
     * Creates a tensor with the sequence lengths, sorting indicator, number of feature channels, batch size, and random initializer type you specify.
     * @paramLabel sequenceLengths
     * @paramLabel sortedSequences
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel data
     */
    constructor(sequenceLengths: Swift.Int[], sortedSequences: Swift.Bool, featureChannelCount: Swift.Int, batchSize: Swift.Int, data: MLCompute.MLCTensorData);
}