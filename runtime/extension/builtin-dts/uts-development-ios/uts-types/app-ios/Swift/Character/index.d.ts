import * as Swift from 'Swift';

/**
 * A single extended grapheme cluster that approximates a user-perceived
 
character.
 */
export class Character{
    /**
     * A UTF-8 encoding of 
.
     */
    utf8: Swift.String.UTF8View
    /**
     * A UTF-16 encoding of 
.
     */
    utf16: Swift.String.UTF16View
    unicodeScalars: Swift.String.UnicodeScalarView
    /**
     * Creates a character from a single-character string.
     * @paramLabel _
     */
    constructor(param1: Swift.Unicode.Scalar);
    /**
     * Creates a character from a single-character string.
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor(extendedGraphemeClusterLiteral: Swift.Character);
    /**
     * Creates a character from a single-character string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of the character, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A mirror that reflects the 
 instance.
     */
    customMirror: Swift.Mirror
    /**
     * A custom playground Quick Look for the 
 instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    /**
     * @paramLabel to
     */
    write<Target>(to: Target): void;
    /**
     * A Boolean value indicating whether this is an ASCII character.
     */
    isASCII: Swift.Bool
    /**
     * The ASCII encoding value of this character, if it is an ASCII character.
     */
    asciiValue: Swift.UInt8
    /**
     * A Boolean value indicating whether this character represents whitespace,
 
including newlines.
     */
    isWhitespace: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a newline.
     */
    isNewline: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a number.
     */
    isNumber: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a whole
 
number.
     */
    isWholeNumber: Swift.Bool
    /**
     * The numeric value this character represents, if it represents a whole
 
number.
     */
    wholeNumberValue: Swift.Int
    /**
     * A Boolean value indicating whether this character represents a
 
hexadecimal digit.
     */
    isHexDigit: Swift.Bool
    /**
     * The numeric value this character represents, if it is a hexadecimal digit.
     */
    hexDigitValue: Swift.Int
    /**
     * A Boolean value indicating whether this character is a letter.
     */
    isLetter: Swift.Bool
    /**
     * Returns an uppercased version of this character.
     */
    uppercased(): Swift.String;
    /**
     * Returns a lowercased version of this character.
     */
    lowercased(): Swift.String;
    /**
     * A Boolean value indicating whether this character is considered uppercase.
     */
    isUppercase: Swift.Bool
    /**
     * A Boolean value indicating whether this character is considered lowercase.
     */
    isLowercase: Swift.Bool
    /**
     * A Boolean value indicating whether this character changes under any form
 
of case conversion.
     */
    isCased: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a symbol.
     */
    isSymbol: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a symbol
 
that naturally appears in mathematical contexts.
     */
    isMathSymbol: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents a currency
 
symbol.
     */
    isCurrencySymbol: Swift.Bool
    /**
     * A Boolean value indicating whether this character represents punctuation.
     */
    isPunctuation: Swift.Bool
}