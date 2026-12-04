import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A configuration object you use to create a tensor.
 */
export class MLCTensorDescriptor extends ObjectiveC.NSObject{
    /**
     * The tensor data type.
     */
    dataType: MLCompute.MLCDataType
    /**
     * The number of dimensions in the tensor.
     */
    dimensionCount: Swift.Int
    /**
     * The allocation size, in bytes, for a tensor.
     */
    tensorAllocationSizeInBytes: Swift.Int
    /**
     * A Boolean that indicates whether you provided the sequence lengths sorted in descending order.
     */
    sortedSequences: Swift.Bool
    /**
     * The maximum number of tensor dimensions.
     */
    static maxTensorDimensions: Swift.Int
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int);
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannelCount
     * @paramLabel batchSize
     * @paramLabel dataType
     */
    constructor(width: Swift.Int, height: Swift.Int, featureChannelCount: Swift.Int, batchSize: Swift.Int, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel convolutionWeightsWithWidth
     * @paramLabel height
     * @paramLabel inputFeatureChannelCount
     * @paramLabel outputFeatureChannelCount
     * @paramLabel dataType
     */
    constructor(convolutionWeightsWithWidth: Swift.Int, height: Swift.Int, inputFeatureChannelCount: Swift.Int, outputFeatureChannelCount: Swift.Int, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel convolutionWeightsWithInputFeatureChannelCount
     * @paramLabel outputFeatureChannelCount
     * @paramLabel dataType
     */
    constructor(convolutionWeightsWithInputFeatureChannelCount: Swift.Int, outputFeatureChannelCount: Swift.Int, dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel convolutionBiasesWithFeatureChannelCount
     * @paramLabel dataType
     */
    constructor(convolutionBiasesWithFeatureChannelCount: Swift.Int, dataType: MLCompute.MLCDataType);
    /**
     * An array that contains the size in each dimension.
     */
    shape: Swift.Int[]
    /**
     * An array that contains the stride, in bytes, in each dimension.
     */
    stride: Swift.Int[]
    /**
     * An array that contains the variable lengths of sequences stored in the tensor.
     */
    sequenceLengths: Swift.Int[]
    /**
     * The batch size for each sequence.
     */
    batchSizePerSequenceStep: Swift.Int[]
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(shape: Swift.Int[], dataType: MLCompute.MLCDataType);
    /**
     * Creates a tensor descriptor with the width and height, number of feature channels, and batch size you specify.
     * @paramLabel shape
     * @paramLabel sequenceLengths
     * @paramLabel sortedSequences
     * @paramLabel dataType
     */
    constructor(shape: Swift.Int[], sequenceLengths: Swift.Int[], sortedSequences: Swift.Bool, dataType: MLCompute.MLCDataType);
}