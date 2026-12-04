import * as Self from 'Self';
import * as Swift from 'Swift';

export interface SIMD<SIMD, Self.MaskStorage, Self.MaskStorage.Scalar> extends SIMDStorage, Hashable, Equatable, ExpressibleByArrayLiteral, Encodable, Decodable, CustomStringConvertible{
    /**
     * The valid indices for subscripting the vector.
     */
    indices: Swift.Range<Swift.Int>
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel repeating
     */
    constructor<SIMD>(repeating: Self.Scalar);
    /**
     * @paramLabel into
     */
    hash<SIMD>(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode<SIMD>(to: Swift.Encoder): void;
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel from
     */
    constructor<SIMD>(from: Swift.Decoder);
    description: Swift.String
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<SIMD>(_with: SIMD, where: Swift.SIMDMask<Self.MaskStorage>): void;
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel arrayLiteral
     */
    constructor<SIMD>(arrayLiteral: Self.Scalar[]);
    /**
     * A vector with the specified value in all lanes.
     * @paramLabel _
     */
    constructor<SIMD, S>(param1: S);
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * The least element in the vector.
     */
    min<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * The greatest element in the vector.
     */
    max<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Replaces elements of this vector with elements of 
 in the lanes
 
where 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replace<SIMD>(_with: Self.Scalar, where: Swift.SIMDMask<Self.MaskStorage>): void;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<SIMD>(_with: SIMD, where: Swift.SIMDMask<Self.MaskStorage>): SIMD;
    /**
     * Returns a copy of this vector, with elements 
 in the lanes where
 
 is 
.
     * @paramLabel with
     * @paramLabel where
     */
    replacing<SIMD>(_with: Self.Scalar, where: Swift.SIMDMask<Self.MaskStorage>): SIMD;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel lowerBound
     * @paramLabel upperBound
     */
    clamp<SIMD, Self.Scalar>(lowerBound: SIMD, upperBound: SIMD): void;
    /**
     * @paramLabel lowerBound
     * @paramLabel upperBound
     */
    clamped<SIMD, Self.Scalar>(lowerBound: SIMD, upperBound: SIMD): SIMD;
    /**
     * A vector with zero in all lanes.
     */
    /**
     * A vector with one in all lanes.
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     */
    /**
     * A vector with zero in all lanes.
     */
    /**
     * A vector with one in all lanes.
     */
    /**
     * @paramLabel lowerBound
     * @paramLabel upperBound
     */
    clamp<SIMD, Self.Scalar>(lowerBound: SIMD, upperBound: SIMD): void;
    /**
     * @paramLabel lowerBound
     * @paramLabel upperBound
     */
    clamped<SIMD, Self.Scalar>(lowerBound: SIMD, upperBound: SIMD): SIMD;
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     * @paramLabel using
     */
    /**
     * Returns a vector with random values from within the specified range in
 
all lanes.
     * @paramLabel in
     */
    leadingZeroBitCount: SIMD
    trailingZeroBitCount: SIMD
    nonzeroBitCount: SIMD
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * Returns the sum of the scalars in the vector, computed with wrapping
 
addition.
     */
    wrappedSum<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addingProduct<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    squareRoot<SIMD, Self.Scalar>(): SIMD;
    /**
     * A vector formed by rounding each lane of the source vector to an integral
 
value according to the specified rounding 
.
     * @paramLabel _
     */
    rounded<SIMD, Self.Scalar>(param1: Swift.FloatingPointRoundingRule): SIMD;
    /**
     * The least element in the vector.
     */
    min<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * The greatest element in the vector.
     */
    max<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * The sum of the scalars in the vector.
     */
    sum<SIMD, Self.Scalar>(): Self.Scalar;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addingProduct<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addingProduct<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addProduct<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addProduct<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    addProduct<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    formSquareRoot<SIMD, Self.Scalar>(): void;
    /**
     * @paramLabel _
     */
    round<SIMD, Self.Scalar>(param1: Swift.FloatingPointRoundingRule): void;
}

export namespace SIMD{
    
    export function .==<SIMD>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .!=<SIMD>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .<<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .<=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .==<SIMD>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .!=<SIMD>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .==<SIMD>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export function .!=<SIMD>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export function .>=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .><SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .<<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .<=<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .>=<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .><SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): Swift.SIMDMask<Self.MaskStorage>;
    export function .<<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export function .<=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export function .>=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export function .><SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): Swift.SIMDMask<Self.MaskStorage>;
    export var zero: SIMD
    export var one: SIMD
    export function random<SIMD, T, Self.Scalar>(_in: Swift.Range<Self.Scalar>, using: T): SIMD;
    export function random<SIMD, Self.Scalar>(_in: Swift.Range<Self.Scalar>): SIMD;
    export function random<SIMD, T, Self.Scalar>(_in: Swift.ClosedRange<Self.Scalar>, using: T): SIMD;
    export function random<SIMD, Self.Scalar>(_in: Swift.ClosedRange<Self.Scalar>): SIMD;
    export var zero: SIMD
    export var one: SIMD
    export function random<SIMD, T, Self.Scalar, Self.Scalar.RawSignificand>(_in: Swift.Range<Self.Scalar>, using: T): SIMD;
    export function random<SIMD, Self.Scalar, Self.Scalar.RawSignificand>(_in: Swift.Range<Self.Scalar>): SIMD;
    export function random<SIMD, T, Self.Scalar, Self.Scalar.RawSignificand>(_in: Swift.ClosedRange<Self.Scalar>, using: T): SIMD;
    export function random<SIMD, Self.Scalar, Self.Scalar.RawSignificand>(_in: Swift.ClosedRange<Self.Scalar>): SIMD;
    
    
    
    
    export function &<<<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    export function &>><SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    export function &+<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    export function &-<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    export function &*<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): SIMD;
    
    
    
    
    
    
    
    
    
    export function &<<<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    export function &>><SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    export function &+<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    export function &-<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    export function &*<SIMD, Self.Scalar>(param1: Self.Scalar, param2: SIMD): SIMD;
    
    
    
    
    
    export function &<<<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    export function &>><SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    export function &+<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    export function &-<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    export function &*<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): SIMD;
    
    
    
    
    
    export function &<<=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    export function &>>=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    export function &+=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    export function &-=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    export function &*=<SIMD, Self.Scalar>(param1: SIMD, param2: SIMD): void;
    
    
    
    
    
    export function &<<=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    export function &>>=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    export function &+=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    export function &-=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    export function &*=<SIMD, Self.Scalar>(param1: SIMD, param2: Self.Scalar): void;
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}