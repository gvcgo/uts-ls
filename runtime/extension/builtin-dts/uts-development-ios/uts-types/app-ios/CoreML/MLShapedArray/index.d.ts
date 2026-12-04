import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

export class MLShapedArray<Scalar>{
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel bytesNoCopy
     * @paramLabel shape
     * @paramLabel strides
     * @paramLabel deallocator
     */
    constructor<Scalar>(bytesNoCopy: Swift.UnsafeRawPointer, shape: Swift.Int[], strides: Swift.Int[], deallocator: Foundation.Data.Deallocator);
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel data
     * @paramLabel shape
     * @paramLabel strides
     */
    constructor<Scalar>(data: Foundation.Data, shape: Swift.Int[], strides: Swift.Int[]);
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel unsafeUninitializedShape
     * @paramLabel initializingWith
     */
    constructor<Scalar>(unsafeUninitializedShape: Swift.Int[], initializingWith: (param0: [Swift.UnsafeMutableBufferPointer<Scalar>, Swift.Int[]])=> void);
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel scalar
     */
    constructor<Scalar>(scalar: Scalar);
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel concatenating
     * @paramLabel alongAxis
     */
    constructor<Scalar = S.Element.Scalar, S, S.Element>(concatenating: S, alongAxis: Swift.Int);
    /**
     * An integer array in which each element represents the size of the corresponding dimension.
     */
    shape: Swift.Int[]
    /**
     * An integer array in which each element is the number of memory locations that span the length of the corresponding dimension.
     */
    strides: Swift.Int[]
    /**
     * @paramLabel _
     */
    withUnsafeShapedBufferPointer<Scalar, R>(param1: (param0: [Swift.UnsafeBufferPointer<Scalar>, Swift.Int[], Swift.Int[]])=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutableShapedBufferPointer<Scalar, R>(param1: (param0: [Swift.UnsafeMutableBufferPointer<Scalar>, Swift.Int[], Swift.Int[]])=> R): R;
    /**
     * A text representation of the shaped array.
     */
    description: Swift.String
    /**
     * The index range of all the elements in the shaped array.
     */
    indices: Swift.Range<Swift.Int>
    /**
     * The index of the first element in the shaped array.
     */
    startIndex: Swift.Int
    /**
     * The index of the last element in the shaped array.
     */
    endIndex: Swift.Int
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel data
     * @paramLabel shape
     */
    constructor<Scalar>(data: Foundation.Data, shape: Swift.Int[]);
    /**
     * Encode a shaped array.
     * @paramLabel to
     */
    encode<Scalar>(to: Swift.Encoder): void;
    /**
     * Creates a shaped array from a decoder.
     * @paramLabel from
     */
    constructor<Scalar>(from: Swift.Decoder);
}