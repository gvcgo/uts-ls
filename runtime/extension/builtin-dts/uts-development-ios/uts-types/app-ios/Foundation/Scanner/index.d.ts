export * from "./NumberRepresentation"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A string parser that scans for substrings or characters in a character set, and for numeric values from decimal, hexadecimal, and floating-point representations.
 */
export class Scanner extends ObjectiveC.NSObject{
    /**
     * The string the scanner will scan.
     */
    string: Swift.String
    /**
     * The character position at which the receiver will begin its next scanning operation.
     */
    scanLocation: Swift.Int
    /**
     * Character set containing the characters the scanner ignores when looking for a scannable element.
     */
    charactersToBeSkipped: Foundation.CharacterSet
    /**
     * Flag that indicates whether the receiver distinguishes case in the characters it scans.
     */
    caseSensitive: Swift.Bool
    /**
     * The locale to use when scanning.
     */
    locale: any
    /**
     * Returns an 
 object initialized to scan a given string.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Returns an 
 object initialized to scan a given string.
     */
    constructor();
    /**
     * Scans for an int value from a decimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanInt32(param1: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Bool;
    /**
     * Scans for an NSInteger value from a decimal representation, returning a found value by reference
     * @paramLabel _
     */
    scanInt(param1: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Bool;
    /**
     * Scans for a long long value from a decimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanInt64(param1: Swift.UnsafeMutablePointer<Swift.Int64>): Swift.Bool;
    /**
     * Scans for an unsigned long long value from a decimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanUnsignedLongLong(param1: Swift.UnsafeMutablePointer<Swift.UInt64>): Swift.Bool;
    /**
     * Scans for a float value, returning a found value by reference.
     * @paramLabel _
     */
    scanFloat(param1: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Bool;
    /**
     * Scans for a double value, returning a found value by reference.
     * @paramLabel _
     */
    scanDouble(param1: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Bool;
    /**
     * Scans for an unsigned value from a hexadecimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanHexInt32(param1: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Bool;
    /**
     * Scans for a long long value from a hexadecimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanHexInt64(param1: Swift.UnsafeMutablePointer<Swift.UInt64>): Swift.Bool;
    /**
     * Scans for a double value from a hexadecimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanHexFloat(param1: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Bool;
    /**
     * Scans for a double value from a hexadecimal representation, returning a found value by reference.
     * @paramLabel _
     */
    scanHexDouble(param1: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Bool;
    /**
     * Scans a given string, returning an equivalent string object by reference if a match is found.
     * @paramLabel _
     * @paramLabel into
     */
    scanString(param1: Swift.String, into: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Scans the string as long as characters from a given character set are encountered, accumulating characters into a string that’s returned by reference.
     * @paramLabel from
     * @paramLabel into
     */
    scanCharacters(from: Foundation.CharacterSet, into: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Scans the string until a given string is encountered, accumulating characters into a string that’s returned by reference.
     * @paramLabel _
     * @paramLabel into
     */
    scanUpTo(param1: Swift.String, into: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Scans the string until a character from a given character set is encountered, accumulating characters into a string that’s returned by reference.
     * @paramLabel from
     * @paramLabel into
     */
    scanUpToCharacters(from: Foundation.CharacterSet, into: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    /**
     * Flag that indicates whether the receiver has exhausted all significant characters.
     */
    isAtEnd: Swift.Bool
    /**
     * Returns an 
 object that scans a given string according to the user’s default locale. 
     * @paramLabel with
     */
    static localizedScanner(_with: Swift.String): any;
    /**
     * Scans for an 
 value, returning a found value by reference.
     * @paramLabel _
     */
    scanDecimal(param1: Swift.UnsafeMutablePointer<Foundation.Decimal>): Swift.Bool;
    currentIndex: Swift.String.Index
    /**
     * Scans for an NSInteger value from a decimal representation, returning a found value by reference
     * @paramLabel representation
     */
    scanInt(representation: Foundation.Scanner.NumberRepresentation): Swift.Int;
    /**
     * Scans for an int value from a decimal representation, returning a found value by reference.
     * @paramLabel representation
     */
    scanInt32(representation: Foundation.Scanner.NumberRepresentation): Swift.Int32;
    /**
     * Scans for a long long value from a decimal representation, returning a found value by reference.
     * @paramLabel representation
     */
    scanInt64(representation: Foundation.Scanner.NumberRepresentation): Swift.Int64;
    /**
     * @paramLabel representation
     */
    scanUInt64(representation: Foundation.Scanner.NumberRepresentation): Swift.UInt64;
    /**
     * Scans for a float value, returning a found value by reference.
     * @paramLabel representation
     */
    scanFloat(representation: Foundation.Scanner.NumberRepresentation): Swift.Float;
    /**
     * Scans for a double value, returning a found value by reference.
     * @paramLabel representation
     */
    scanDouble(representation: Foundation.Scanner.NumberRepresentation): Swift.Double;
    /**
     * Scans for an 
 value, returning a found value by reference.
     */
    scanDecimal(): Foundation.Decimal;
    /**
     * Scans a given string, returning an equivalent string object by reference if a match is found.
     * @paramLabel _
     */
    scanString(param1: Swift.String): Swift.String;
    /**
     * Scans the string as long as characters from a given character set are encountered, accumulating characters into a string that’s returned by reference.
     * @paramLabel from
     */
    scanCharacters(from: Foundation.CharacterSet): Swift.String;
    /**
     * @paramLabel _
     */
    scanUpToString(param1: Swift.String): Swift.String;
    /**
     * Scans the string until a character from a given character set is encountered, accumulating characters into a string that’s returned by reference.
     * @paramLabel from
     */
    scanUpToCharacters(from: Foundation.CharacterSet): Swift.String;
    scanCharacter(): Swift.Character;
}