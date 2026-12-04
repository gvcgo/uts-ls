import * as Self from 'Self';
import * as CoreML from 'CoreML';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An interface that defines a shaped array type.
 */
export interface MLShapedArrayProtocol<MLShapedArrayProtocol, Self.Scalar> extends RandomAccessCollection, BidirectionalCollection, Collection, Sequence, MutableCollection, ExpressibleByArrayLiteral{
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel bytesNoCopy
     * @paramLabel shape
     * @paramLabel strides
     * @paramLabel deallocator
     */
    constructor<MLShapedArrayProtocol>(bytesNoCopy: Swift.UnsafeRawPointer, shape: Swift.Int[], strides: Swift.Int[], deallocator: Foundation.Data.Deallocator);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel unsafeUninitializedShape
     * @paramLabel initializingWith
     */
    constructor<MLShapedArrayProtocol>(unsafeUninitializedShape: Swift.Int[], initializingWith: (param0: [Swift.UnsafeMutableBufferPointer<Self.Scalar>, Swift.Int[]])=> void);
    /**
     * An integer array in which each element represents the size of the corresponding dimension.
     */
    shape: Swift.Int[]
    /**
     * An integer array in which each element is the number of memory locations that spans the length of the corresponding dimension.
     */
    strides: Swift.Int[]
    /**
     * @paramLabel _
     */
    withUnsafeShapedBufferPointer<MLShapedArrayProtocol, R>(param1: (param0: [Swift.UnsafeBufferPointer<Self.Scalar>, Swift.Int[], Swift.Int[]])=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutableShapedBufferPointer<MLShapedArrayProtocol, R>(param1: (param0: [Swift.UnsafeMutableBufferPointer<Self.Scalar>, Swift.Int[], Swift.Int[]])=> R): R;
    /**
     * A Boolean value that indicates whether the shaped array lacks a shape.
     */
    isScalar: Swift.Bool
    /**
     * The number of elements in the shaped array’s first dimension.
     */
    count: Swift.Int
    /**
     * The total number of elements in the shaped array type.
     */
    scalarCount: Swift.Int
    /**
     * A computed property that generates a linear array that contains every element, or assigns the elements of an array to the shaped array’s elements.
     */
    scalars: Self.Scalar[]
    /**
     * A computed property that returns the first element when the shape isn’t empty, or sets the shaped array’s underlying scalar type.
     */
    scalar: Self.Scalar
    /**
     * Assigns the shaped array’s elements to a value.
     * @paramLabel with
     */
    fill<MLShapedArrayProtocol>(_with: Self.Scalar): void;
    /**
     * Assigns the shaped array’s elements to a value.
     * @paramLabel with
     */
    fill<MLShapedArrayProtocol, C>(_with: C): void;
    /**
     * @paramLabel after
     */
    index<MLShapedArrayProtocol>(after: Self.Index): Self.Index;
    /**
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<MLShapedArrayProtocol>(param1: Self.Index, offsetBy: Swift.Int): Self.Index;
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel identityMatrixOfSize
     */
    constructor<MLShapedArrayProtocol, Self.Scalar, Self.Scalar.RawSignificand>(identityMatrixOfSize: Swift.Int);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel randomScalarsIn
     * @paramLabel shape
     */
    constructor<MLShapedArrayProtocol, Self.Scalar, Self.Scalar.RawSignificand>(randomScalarsIn: Swift.Range<Self.Scalar>, shape: Swift.Int[]);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel identityMatrixOfSize
     */
    constructor<MLShapedArrayProtocol, Self.Scalar>(identityMatrixOfSize: Swift.Int);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel randomScalarsIn
     * @paramLabel shape
     */
    constructor<MLShapedArrayProtocol, Self.Scalar>(randomScalarsIn: Swift.Range<Self.Scalar>, shape: Swift.Int[]);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel arrayLiteral
     */
    constructor<MLShapedArrayProtocol>(arrayLiteral: Self.Scalar[]);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel repeating
     * @paramLabel shape
     */
    constructor<MLShapedArrayProtocol>(repeating: Self.Scalar, shape: Swift.Int[]);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel scalars
     * @paramLabel shape
     */
    constructor<MLShapedArrayProtocol, S>(scalars: S, shape: Swift.Int[]);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel bytesNoCopy
     * @paramLabel shape
     * @paramLabel deallocator
     */
    constructor<MLShapedArrayProtocol>(bytesNoCopy: Swift.UnsafeRawPointer, shape: Swift.Int[], deallocator: Foundation.Data.Deallocator);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel converting
     */
    constructor<MLShapedArrayProtocol, T>(converting: T);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel _
     */
    constructor<MLShapedArrayProtocol>(param1: CoreML.MLMultiArray);
    /**
     * Creates a shaped array type by converting a multiarray.
     * @paramLabel converting
     */
    constructor<MLShapedArrayProtocol>(converting: CoreML.MLMultiArray);
}