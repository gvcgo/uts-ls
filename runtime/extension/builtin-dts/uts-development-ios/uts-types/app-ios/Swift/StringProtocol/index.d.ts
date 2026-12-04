import * as Swift from 'Swift';
import * as Self from 'Self';

export interface StringProtocol<StringProtocol, Self.SubSequence, Self.UTF16View, Self.UTF8View, Self.UnicodeScalarView> extends TextOutputStreamable, TextOutputStream, LosslessStringConvertible, CustomStringConvertible, Hashable, Equatable, ExpressibleByStringInterpolation, ExpressibleByStringLiteral, ExpressibleByExtendedGraphemeClusterLiteral, ExpressibleByUnicodeScalarLiteral, Comparable, BidirectionalCollection, Collection, Sequence{
    utf8: Self.UTF8View
    utf16: Self.UTF16View
    unicodeScalars: Self.UnicodeScalarView
    /**
     * @paramLabel _
     */
    hasPrefix<StringProtocol>(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     */
    hasSuffix<StringProtocol>(param1: Swift.String): Swift.Bool;
    /**
     * Returns a version of the string with all letters
 
converted to lowercase, taking into account the specified
 
locale.
     */
    lowercased<StringProtocol>(): Swift.String;
    /**
     * Returns a version of the string with all letters
 
converted to uppercase, taking into account the specified
 
locale.
     */
    uppercased<StringProtocol>(): Swift.String;
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel decoding
     * @paramLabel as
     */
    constructor<StringProtocol, C, Encoding>(decoding: C, as: Encoding);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel cString
     */
    constructor<StringProtocol>(cString: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a string from the null-terminated sequence of bytes at the given
 
pointer.
     * @paramLabel decodingCString
     * @paramLabel as
     */
    constructor<StringProtocol, Encoding>(decodingCString: Swift.UnsafePointer<Encoding.CodeUnit>, as: Encoding);
    /**
     * @paramLabel _
     */
    withCString<StringProtocol, Result>(param1: (param0: (Swift.UnsafePointer<Swift.Int8>))=> Result): Result;
    /**
     * @paramLabel encodedAs
     * @paramLabel _
     */
    withCString<StringProtocol, Result, Encoding>(encodedAs: Encoding, param2: (param0: (Swift.UnsafePointer<Encoding.CodeUnit>))=> Result): Result;
    /**
     * @paramLabel into
     */
    hash<StringProtocol>(into: Swift.Hasher): void;
    /**
     * @paramLabel _
     */
    hasPrefix<StringProtocol, Prefix>(param1: Prefix): Swift.Bool;
    /**
     * @paramLabel _
     */
    hasSuffix<StringProtocol, Suffix>(param1: Suffix): Swift.Bool;
}

export namespace StringProtocol{
    
    
    
    
    
    
}