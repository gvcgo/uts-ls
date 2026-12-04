import * as Swift from 'Swift';

/**
 * A vector of 64 scalar values.
 */
export class SIMD64<Scalar>{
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
    constructor<Scalar>(param1: Scalar, param2: Scalar, param3: Scalar, param4: Scalar, param5: Scalar, param6: Scalar, param7: Scalar, param8: Scalar, param9: Scalar, param10: Scalar, param11: Scalar, param12: Scalar, param13: Scalar, param14: Scalar, param15: Scalar, param16: Scalar, param17: Scalar, param18: Scalar, param19: Scalar, param20: Scalar, param21: Scalar, param22: Scalar, param23: Scalar, param24: Scalar, param25: Scalar, param26: Scalar, param27: Scalar, param28: Scalar, param29: Scalar, param30: Scalar, param31: Scalar, param32: Scalar, param33: Scalar, param34: Scalar, param35: Scalar, param36: Scalar, param37: Scalar, param38: Scalar, param39: Scalar, param40: Scalar, param41: Scalar, param42: Scalar, param43: Scalar, param44: Scalar, param45: Scalar, param46: Scalar, param47: Scalar, param48: Scalar, param49: Scalar, param50: Scalar, param51: Scalar, param52: Scalar, param53: Scalar, param54: Scalar, param55: Scalar, param56: Scalar, param57: Scalar, param58: Scalar, param59: Scalar, param60: Scalar, param61: Scalar, param62: Scalar, param63: Scalar, param64: Scalar);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel lowHalf
     * @paramLabel highHalf
     */
    constructor<Scalar>(lowHalf: Swift.SIMD32<Scalar>, highHalf: Swift.SIMD32<Scalar>);
    /**
     * A half-length vector made up of the low elements of the vector.
     */
    lowHalf: Swift.SIMD32<Scalar>
    /**
     * A half-length vector made up of the high elements of the vector.
     */
    highHalf: Swift.SIMD32<Scalar>
    /**
     * A half-length vector made up of the even elements of the vector.
     */
    evenHalf: Swift.SIMD32<Scalar>
    /**
     * A half-length vector made up of the odd elements of the vector.
     */
    oddHalf: Swift.SIMD32<Scalar>
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int8>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int32>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int64>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.UInt>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMD64<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &+=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &-=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static &*=<Scalar = Swift.Int>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float16>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Float>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<<Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .<=<Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .><Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .>=<Scalar = Swift.Double>(param1: Swift.SIMD64<Scalar>, param2: Swift.SIMD64<Scalar>): Swift.SIMDMask<Swift.SIMD64>;
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel truncatingIfNeeded
     */
    constructor<Scalar, Other>(truncatingIfNeeded: Swift.SIMD64<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel clamping
     */
    constructor<Scalar, Other>(clamping: Swift.SIMD64<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     * @paramLabel rounding
     */
    constructor<Scalar, Other>(param1: Swift.SIMD64<Other>, rounding: Swift.FloatingPointRoundingRule);
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD64<Other>);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<Scalar, Other>(param1: Swift.SIMD64<Other>);
}