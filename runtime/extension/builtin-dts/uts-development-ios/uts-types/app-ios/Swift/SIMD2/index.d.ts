import * as Swift from 'Swift';

/**
 * A vector of two scalar values.
 */
export class SIMD2<Scalar>{
    /**
     * The number of scalars, or elements, in a vector of this type.
     */
    scalarCount: Swift.Int
    /**
     * A vector with the specified value in all lanes.
     */
    constructor<Scalar>();
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Scalar>(param1: Scalar, param2: Scalar);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel x
     * @paramLabel y
     */
    constructor<Scalar>(x: Scalar, y: Scalar);
    /**
     * The first element of the vector.
     */
    x: Scalar
    /**
     * The second element of the vector.
     */
    y: Scalar
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int8>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int32>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int64>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMD2<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float16>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Double>(param1: Swift.SIMD2<Scalar>, param2: Swift.SIMD2<Scalar>): Swift.SIMDMask<Swift.SIMD2>;
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel truncatingIfNeeded
     */
    constructor<Scalar, Other>(truncatingIfNeeded: Swift.SIMD2<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel clamping
     */
    constructor<Scalar, Other>(clamping: Swift.SIMD2<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     * @paramLabel rounding
     */
    constructor<Scalar, Other>(param1: Swift.SIMD2<Other>, rounding: Swift.FloatingPointRoundingRule);
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD2<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD2<Other>);
}