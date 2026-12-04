import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a mutable set of Unicode character values that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSMutableCharacterSet extends Foundation.NSCharacterSet{
    /**
     * Adds to the receiver the characters in a given string.
     * @paramLabel in
     */
    addCharacters(_in: Foundation._NSRange): void;
    /**
     * Removes from the receiver the characters in a given string.
     * @paramLabel in
     */
    removeCharacters(_in: Foundation._NSRange): void;
    /**
     * Adds to the receiver the characters in a given string.
     * @paramLabel in
     */
    addCharacters(_in: Swift.String): void;
    /**
     * Removes from the receiver the characters in a given string.
     * @paramLabel in
     */
    removeCharacters(_in: Swift.String): void;
    /**
     * Modifies the receiver so it contains all characters that exist in either the receiver or another set.
     * @paramLabel with
     */
    formUnion(_with: Foundation.CharacterSet): void;
    /**
     * Modifies the receiver so it contains only characters that exist in both the receiver and another set.
     * @paramLabel with
     */
    formIntersection(_with: Foundation.CharacterSet): void;
    /**
     * Replaces all the characters in the receiver with all the characters it didn’t previously contain.
     */
    invert(): void;
    /**
     * Returns a character set containing the characters in Unicode General Category Cc and Cf.
     */
    static control(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category Zs and 
 (
).
     */
    static whitespace(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing characters in Unicode General Category Z*, 
 ~ 
, and 
.
     */
    static whitespaceAndNewline(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in the category of decimal numbers.
     */
    static decimalDigit(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category L* & M*.
     */
    static letter(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category Ll.
     */
    static lowercaseLetter(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category Lu and Lt.
     */
    static uppercaseLetter(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category M*.
     */
    static nonBase(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Categories L*, M*, and N*.
     */
    static alphanumeric(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing individual Unicode characters that can also be represented as composed character sequences (such as for letters with accents), by the definition of “standard decomposition” in version 3.2 of the Unicode character encoding standard.
     */
    static decomposable(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing values in the category of Non-Characters or that have not yet been defined in version 3.2 of the Unicode standard.
     */
    static illegal(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category P*.
     */
    static punctuation(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category Lt.
     */
    static capitalizedLetter(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the characters in Unicode General Category S*.
     */
    static symbol(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set containing the newline characters (
 ~ 
, 
, 
, and 
).
     */
    static newline(): Foundation.NSMutableCharacterSet;
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     * @paramLabel range
     */
    constructor(range: Foundation._NSRange);
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     * @paramLabel charactersIn
     */
    constructor(charactersIn: Swift.String);
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     * @paramLabel bitmapRepresentation
     */
    constructor(bitmapRepresentation: Foundation.Data);
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     */
    constructor();
}