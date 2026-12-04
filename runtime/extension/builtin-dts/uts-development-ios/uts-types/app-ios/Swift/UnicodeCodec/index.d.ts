import * as Self from 'Self';
import * as Swift from 'Swift';

export interface UnicodeCodec<UnicodeCodec>{
    /**
     * Creates an instance of the codec.
     */
    constructor<UnicodeCodec>();
    /**
     * @paramLabel _
     */
    decode<UnicodeCodec, I>(param1: I): Swift.UnicodeDecodingResult;
    /**
     * Encodes a Unicode scalar as a series of code units by calling the given
 
closure on each code unit.
     * @paramLabel _
     * @paramLabel into
     */
}

export namespace UnicodeCodec{
    export function encode<UnicodeCodec>(param1: Swift.Unicode.Scalar, into: (param0: (Self.CodeUnit))=> void): void;
}