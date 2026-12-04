import * as ObjectiveC from 'ObjectiveC';
import * as CoreVideo from 'CoreVideo';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * A machine learning collection type that stores numeric values in an array with multiple dimensions.
 */
export class MLMultiArray extends ObjectiveC.NSObject{
    /**
     * A pointer to the multiarray’s underlying memory.
     */
    dataPointer: Swift.UnsafeMutableRawPointer
    /**
     * The underlying type of the multiarray.
     */
    dataType: CoreML.MLMultiArrayDataType
    /**
     * The multiarray’s multidimensional shape as a number array in which each element’s value is the size of the corresponding dimension.
     */
    shape: Foundation.NSNumber[]
    /**
     * A number array in which each element is the number of memory locations that span the length of the corresponding dimension.
     */
    strides: Foundation.NSNumber[]
    /**
     * The total number of elements in the multiarray.
     */
    count: Swift.Int
    /**
     * A reference to the multiarray’s underlying pixel buffer.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     */
    constructor();
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(shape: Foundation.NSNumber[], dataType: CoreML.MLMultiArrayDataType);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel dataPointer
     * @paramLabel shape
     * @paramLabel dataType
     * @paramLabel strides
     * @paramLabel deallocator
     */
    constructor(dataPointer: Swift.UnsafeMutableRawPointer, shape: Foundation.NSNumber[], dataType: CoreML.MLMultiArrayDataType, strides: Foundation.NSNumber[], deallocator: (param0: (Swift.UnsafeMutableRawPointer))=> void);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel pixelBuffer
     * @paramLabel shape
     */
    constructor(pixelBuffer: CoreVideo.CVBuffer, shape: Foundation.NSNumber[]);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel concatenating
     * @paramLabel axis
     * @paramLabel dataType
     */
    constructor(concatenating: CoreML.MLMultiArray[], axis: Swift.Int, dataType: CoreML.MLMultiArrayDataType);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel _
     */
    constructor<C, C.Element>(param1: C);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel _
     */
    constructor<C>(param1: C);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel _
     */
    constructor<C>(param1: C);
    /**
     * Creates a multiarray sharing the surface of a pixel buffer.
     * @paramLabel _
     */
    constructor<ShapedArray>(param1: ShapedArray);
    /**
     * @paramLabel _
     */
    withUnsafeBytes<R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutableBytes<R>(param1: (param0: [Swift.UnsafeMutableRawBufferPointer, Swift.Int[]])=> R): R;
    /**
     * @paramLabel ofType
     * @paramLabel _
     */
    withUnsafeBufferPointer<S, R>(ofType: S, param2: (param0: (Swift.UnsafeBufferPointer<S>))=> R): R;
    /**
     * @paramLabel ofType
     * @paramLabel _
     */
    withUnsafeMutableBufferPointer<S, R>(ofType: S, param2: (param0: [Swift.UnsafeMutableBufferPointer<S>, Swift.Int[]])=> R): R;
}