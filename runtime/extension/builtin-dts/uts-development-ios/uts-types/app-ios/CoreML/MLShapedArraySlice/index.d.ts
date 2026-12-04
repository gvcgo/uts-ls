import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

export class MLShapedArraySlice<Scalar>{
    /**
     * An integer array in which each element represents the size of the corresponding dimension.
     */
    shape: Swift.Int[]
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel bytesNoCopy
     * @paramLabel shape
     * @paramLabel strides
     * @paramLabel deallocator
     */
    constructor<Scalar>(bytesNoCopy: Swift.UnsafeRawPointer, shape: Swift.Int[], strides: Swift.Int[], deallocator: Foundation.Data.Deallocator);
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel unsafeUninitializedShape
     * @paramLabel initializingWith
     */
    constructor<Scalar>(unsafeUninitializedShape: Swift.Int[], initializingWith: (param0: [Swift.UnsafeMutableBufferPointer<Scalar>, Swift.Int[]])=> void);
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel scalar
     */
    constructor<Scalar>(scalar: Scalar);
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel data
     * @paramLabel shape
     * @paramLabel strides
     */
    constructor<Scalar>(data: Foundation.Data, shape: Swift.Int[], strides: Swift.Int[]);
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel concatenating
     * @paramLabel alongAxis
     */
    constructor<Scalar = S.Element.Scalar, S, S.Element>(concatenating: S, alongAxis: Swift.Int);
    /**
     * An integer array in which each element is the number of memory locations that spans the length of the corresponding dimension.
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
     * The index of the first element in the shaped array slice.
     */
    startIndex: Swift.Int
    /**
     * The index of the last element in the shaped array slice.
     */
    endIndex: Swift.Int
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel data
     * @paramLabel shape
     */
    constructor<Scalar>(data: Foundation.Data, shape: Swift.Int[]);
    /**
     * Encodes the array slice.
     * @paramLabel to
     */
    encode<Scalar>(to: Swift.Encoder): void;
    /**
     * Creates an array slice from the passed decoder.
     * @paramLabel from
     */
    constructor<Scalar>(from: Swift.Decoder);
}