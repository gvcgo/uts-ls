import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that describes the shape, stride, data type, and, optionally, the memory location of an n-dimensional array.
 */
export class BNNSNDArrayDescriptor{
    /**
     * Returns a new n-dimensional array descriptor.
     */
    constructor();
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel flags
     * @paramLabel layout
     * @paramLabel size
     * @paramLabel stride
     * @paramLabel data
     * @paramLabel data_type
     * @paramLabel table_data
     * @paramLabel table_data_type
     * @paramLabel data_scale
     * @paramLabel data_bias
     */
    constructor(flags: Accelerate.BNNSNDArrayFlags, layout: Accelerate.BNNSDataLayout, size: [Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int], stride: [Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int], data: Swift.UnsafeMutableRawPointer, data_type: Accelerate.BNNSDataType, table_data: Swift.UnsafeMutableRawPointer, table_data_type: Accelerate.BNNSDataType, data_scale: Swift.Float, data_bias: Swift.Float);
    dataSize: Swift.Int
    /**
     * @paramLabel randomNormalUsing
     * @paramLabel mean
     * @paramLabel standardDeviation
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar>(randomNormalUsing: Accelerate.BNNS.RandomGenerator, mean: Scalar, standardDeviation: Scalar, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomUniformUsing
     * @paramLabel range
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar>(randomUniformUsing: Accelerate.BNNS.RandomGenerator, range: Swift.ClosedRange<Scalar>, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomUniformUsing
     * @paramLabel range
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar>(randomUniformUsing: Accelerate.BNNS.RandomGenerator, range: Swift.ClosedRange<Scalar>, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel dataType
     * @paramLabel shape
     */
    constructor(dataType: Accelerate.BNNSDataType, shape: Accelerate.BNNS.Shape);
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel data
     * @paramLabel scalarType
     * @paramLabel shape
     */
    constructor(data: Swift.UnsafeMutableRawBufferPointer, scalarType: Accelerate.BNNSScalar.Type, shape: Accelerate.BNNS.Shape);
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel data
     * @paramLabel shape
     */
    constructor<T>(data: Swift.UnsafeMutableBufferPointer<T>, shape: Accelerate.BNNS.Shape);
    /**
     * Returns a new n-dimensional array descriptor that’s allocated with uninitialized memory.
     * @paramLabel scalarType
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocateUninitialized(scalarType: Accelerate.BNNSScalar.Type, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel initializingFrom
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<C, C.Element>(initializingFrom: C, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomIn
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar>(randomIn: Swift.ClosedRange<Scalar>, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomIn
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar, Scalar.RawSignificand>(randomIn: Swift.ClosedRange<Scalar>, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomIn
     * @paramLabel using
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar, Generator>(randomIn: Swift.ClosedRange<Scalar>, using: Generator, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel randomIn
     * @paramLabel using
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<Scalar, Generator, Scalar.RawSignificand>(randomIn: Swift.ClosedRange<Scalar>, using: Generator, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel repeating
     * @paramLabel shape
     * @paramLabel batchSize
     */
    static allocate<T>(repeating: T, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int): Accelerate.BNNSNDArrayDescriptor;
    /**
     * @paramLabel of
     * @paramLabel batchSize
     */
    makeArray<T>(of: T, batchSize: Swift.Int): T[];
    /**
     * The shape of the n-dimensional array.
     */
    shape: Accelerate.BNNS.Shape
    /**
     * Deallocates the memory block previously allocated to this n-dimensional array descriptor.
     */
    deallocate(): void;
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel data
     * @paramLabel scalarType
     * @paramLabel shape
     * @paramLabel batchSize
     */
    constructor(data: Swift.UnsafeMutableRawBufferPointer, scalarType: Accelerate.BNNSScalar.Type, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int);
    /**
     * Returns a new n-dimensional array descriptor.
     * @paramLabel data
     * @paramLabel shape
     * @paramLabel batchSize
     */
    constructor<T>(data: Swift.UnsafeMutableBufferPointer<T>, shape: Accelerate.BNNS.Shape, batchSize: Swift.Int);
}