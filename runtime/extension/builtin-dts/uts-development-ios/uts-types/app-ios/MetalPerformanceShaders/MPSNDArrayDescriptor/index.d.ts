import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayDescriptor extends ObjectiveC.NSObject{
    dataType: MetalPerformanceShaders.MPSDataType
    numberOfDimensions: Swift.Int
    /**
     * @paramLabel ofDimension
     */
    length(ofDimension: Swift.Int): Swift.Int;
    /**
     * @paramLabel forDimension
     */
    sliceRange(forDimension: Swift.Int): MetalPerformanceShaders.MPSDimensionSlice;
    /**
     * @paramLabel _
     * @paramLabel withSubrange
     */
    sliceDimension(param1: Swift.Int, withSubrange: MetalPerformanceShaders.MPSDimensionSlice): void;
    /**
     * @paramLabel _
     * @paramLabel withDimension
     */
    transposeDimension(param1: Swift.Int, withDimension: Swift.Int): void;
    dimensionOrder(): Swift.SIMD16<Swift.UInt8>;
    /**
     * @paramLabel dataType
     * @paramLabel dimensionCount
     * @paramLabel dimensionSizes
     */
    constructor(dataType: MetalPerformanceShaders.MPSDataType, dimensionCount: Swift.Int, dimensionSizes: Swift.UnsafeMutablePointer<Swift.Int>);
    /**
     * @paramLabel dataType
     * @paramLabel shape
     */
    constructor(dataType: MetalPerformanceShaders.MPSDataType, shape: Foundation.NSNumber[]);
    /**
     * @paramLabel withDimensionCount
     * @paramLabel dimensionSizes
     */
    reshape(withDimensionCount: Swift.Int, dimensionSizes: Swift.UnsafeMutablePointer<Swift.Int>): void;
    /**
     * @paramLabel withShape
     */
    reshape(withShape: Foundation.NSNumber[]): void;
}