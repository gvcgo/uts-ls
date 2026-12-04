import * as Swift from 'Swift';

export class SIMDMask<Storage, Storage.Scalar>{
    /**
     * A vector with the specified value in all lanes.
     */
    constructor<Storage, Storage.Scalar>();
    /**
     * The number of scalars, or elements, in a vector of this type.
     */
    scalarCount: Swift.Int
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Returns a vector mask with 
 or 
 randomly assigned in each
 
lane.
     * @paramLabel using
     */
    static random<Storage, T, Storage.Scalar>(using: T): Swift.SIMDMask<Storage>;
    /**
     * Returns a vector mask with 
 or 
 randomly assigned in each
 
lane.
     */
    static random<Storage, Storage.Scalar>(): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage, Storage.Scalar>(param1: Swift.Bool, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage, Storage.Scalar>(param1: Swift.Bool, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage, Storage.Scalar>(param1: Swift.Bool, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>, param2: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD2<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD2<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD2<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD4<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD4<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD4<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD8<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD8<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD8<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD16<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD16<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD16<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD32<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD32<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD32<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD64<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD64<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD64<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD3<Swift.Int8>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD3<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD3<Swift.Int8>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD2<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD2<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD2<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD4<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD4<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD4<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD8<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD8<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD8<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD16<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD16<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD16<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD32<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD32<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD32<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD64<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD64<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD64<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD3<Swift.Int16>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD3<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD3<Swift.Int16>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD2<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD2<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD2<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD4<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD4<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD4<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD8<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD8<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD8<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD16<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD16<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD16<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD32<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD32<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD32<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD64<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD64<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD64<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD3<Swift.Int32>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD3<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD3<Swift.Int32>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD2<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD2<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD2<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD4<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD4<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD4<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD8<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD8<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD8<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD16<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD16<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD16<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD32<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD32<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD32<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD64<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD64<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD64<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD3<Swift.Int64>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD3<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD3<Swift.Int64>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD2<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD2<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD2<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD4<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD4<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD4<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD8<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD8<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD8<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD16<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD16<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD16<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD32<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD32<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD32<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD64<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD64<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD64<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     */
    static .!<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .&=<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .^=<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .|=<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .==<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static .!=<Storage = Swift.SIMD3<Swift.Int>>(param1: Swift.SIMDMask<Storage>, param2: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<Storage = Swift.SIMD3<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<Storage = Swift.SIMD3<Swift.Int>>(_with: Swift.SIMDMask<Storage>, where: Swift.SIMDMask<Storage>): Swift.SIMDMask<Storage>;
}