import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of the length and data type of a vector.
 */
export class MPSVectorDescriptor extends ObjectiveC.NSObject{
    length: Swift.Int
    vectors: Swift.Int
    dataType: MetalPerformanceShaders.MPSDataType
    vectorBytes: Swift.Int
    /**
     * @paramLabel length
     * @paramLabel dataType
     */
    constructor(length: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * @paramLabel length
     * @paramLabel vectors
     * @paramLabel vectorBytes
     * @paramLabel dataType
     */
    constructor(length: Swift.Int, vectors: Swift.Int, vectorBytes: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * @paramLabel forLength
     * @paramLabel dataType
     */
    static vectorBytes(forLength: Swift.Int, dataType: MetalPerformanceShaders.MPSDataType): Swift.Int;
    constructor();
}