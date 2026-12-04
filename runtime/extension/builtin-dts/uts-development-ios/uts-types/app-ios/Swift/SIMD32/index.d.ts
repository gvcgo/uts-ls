import * as Swift from 'Swift';

/**
 * A vector of 32 scalar values.
 */
export class SIMD32<Scalar>{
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
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Scalar>(param1: Scalar, param2: Scalar, param3: Scalar, param4: Scalar, param5: Scalar, param6: Scalar, param7: Scalar, param8: Scalar, param9: Scalar, param10: Scalar, param11: Scalar, param12: Scalar, param13: Scalar, param14: Scalar, param15: Scalar, param16: Scalar, param17: Scalar, param18: Scalar, param19: Scalar, param20: Scalar, param21: Scalar, param22: Scalar, param23: Scalar, param24: Scalar, param25: Scalar, param26: Scalar, param27: Scalar, param28: Scalar, param29: Scalar, param30: Scalar, param31: Scalar, param32: Scalar);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel lowHalf
     * @paramLabel highHalf
     */
    constructor<Scalar>(lowHalf: Swift.SIMD16<Scalar>, highHalf: Swift.SIMD16<Scalar>);
    /**
     * A half-length vector made up of the low elements of the vector.
     */
    lowHalf: Swift.SIMD16<Scalar>
    /**
     * A half-length vector made up of the high elements of the vector.
     */
    highHalf: Swift.SIMD16<Scalar>
    /**
     * A half-length vector made up of the even elements of the vector.
     */
    evenHalf: Swift.SIMD16<Scalar>
    /**
     * A half-length vector made up of the odd elements of the vector.
     */
    oddHalf: Swift.SIMD16<Scalar>
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int8>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int32>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int64>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMD32<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float16>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Double>(param1: Swift.SIMD32<Scalar>, param2: Swift.SIMD32<Scalar>): Swift.SIMDMask<Swift.SIMD32>;
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel truncatingIfNeeded
     */
    constructor<Scalar, Other>(truncatingIfNeeded: Swift.SIMD32<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel clamping
     */
    constructor<Scalar, Other>(clamping: Swift.SIMD32<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     * @paramLabel rounding
     */
    constructor<Scalar, Other>(param1: Swift.SIMD32<Other>, rounding: Swift.FloatingPointRoundingRule);
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD32<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD32<Other>);
}