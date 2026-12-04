import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A set of Unicode character values for use in search operations.
 */
export class CharacterSet{
    /**
     * Creates a set containing the elements of the given array literal.
     */
    constructor();
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel charactersIn
     */
    constructor(charactersIn: Swift.Range<Swift.Unicode.Scalar>);
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel charactersIn
     */
    constructor(charactersIn: Swift.ClosedRange<Swift.Unicode.Scalar>);
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel charactersIn
     */
    constructor(charactersIn: Swift.String);
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel bitmapRepresentation
     */
    constructor(bitmapRepresentation: Foundation.Data);
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Returns a character set containing the characters in Unicode General Category Cc and Cf.
     */
    static controlCharacters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category Zs and 
.
     */
    static whitespaces: Foundation.CharacterSet
    /**
     * Returns a character set containing characters in Unicode General Category Z*, 
, and 
.
     */
    static whitespacesAndNewlines: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in the category of Decimal Numbers.
     */
    static decimalDigits: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category L* & M*.
     */
    static letters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category Ll.
     */
    static lowercaseLetters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category Lu and Lt.
     */
    static uppercaseLetters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category M*.
     */
    static nonBaseCharacters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Categories L*, M*, and N*.
     */
    static alphanumerics: Foundation.CharacterSet
    /**
     * Returns a character set containing individual Unicode characters that can also be represented as composed character sequences (such as for letters with accents), by the definition of “standard decomposition” in version 3.2 of the Unicode character encoding standard.
     */
    static decomposables: Foundation.CharacterSet
    /**
     * Returns a character set containing values in the category of Non-Characters or that have not yet been defined in version 3.2 of the Unicode standard.
     */
    static illegalCharacters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category P*.
     */
    static punctuationCharacters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category Lt.
     */
    static capitalizedLetters: Foundation.CharacterSet
    /**
     * Returns a character set containing the characters in Unicode General Category S*.
     */
    static symbols: Foundation.CharacterSet
    /**
     * Returns a character set containing the newline characters (
, 
, 
, and 
).
     */
    static newlines: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a user URL subcomponent.
     */
    static urlUserAllowed: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a password URL subcomponent.
     */
    static urlPasswordAllowed: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a host URL subcomponent.
     */
    static urlHostAllowed: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a path URL component.
     */
    static urlPathAllowed: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a query URL component.
     */
    static urlQueryAllowed: Foundation.CharacterSet
    /**
     * Returns the character set for characters allowed in a fragment URL component.
     */
    static urlFragmentAllowed: Foundation.CharacterSet
    /**
     * Returns a representation of the 
 in binary format.
     */
    bitmapRepresentation: Foundation.Data
    /**
     * Returns an inverted copy of the receiver.
     */
    inverted: Foundation.CharacterSet
    /**
     * Returns true if the 
 has a member in the specified plane.
     * @paramLabel inPlane
     */
    hasMember(inPlane: Swift.UInt8): Swift.Bool;
    /**
     * Insert the values from the specified string into the 
.
     * @paramLabel charactersIn
     */
    insert(charactersIn: Swift.Range<Swift.Unicode.Scalar>): void;
    /**
     * Insert the values from the specified string into the 
.
     * @paramLabel charactersIn
     */
    insert(charactersIn: Swift.ClosedRange<Swift.Unicode.Scalar>): void;
    /**
     * Remove the values from the specified string from the 
.
     * @paramLabel charactersIn
     */
    remove(charactersIn: Swift.Range<Swift.Unicode.Scalar>): void;
    /**
     * Remove the values from the specified string from the 
.
     * @paramLabel charactersIn
     */
    remove(charactersIn: Swift.ClosedRange<Swift.Unicode.Scalar>): void;
    /**
     * Insert the values from the specified string into the 
.
     * @paramLabel charactersIn
     */
    insert(charactersIn: Swift.String): void;
    /**
     * Remove the values from the specified string from the 
.
     * @paramLabel charactersIn
     */
    remove(charactersIn: Swift.String): void;
    /**
     * Invert the contents of the 
.
     */
    invert(): void;
    /**
     * Insert the values from the specified string into the 
.
     * @paramLabel _
     */
    insert(param1: Swift.Unicode.Scalar): [Swift.Bool, Swift.Unicode.Scalar];
    /**
     * @paramLabel with
     */
    update(_with: Swift.Unicode.Scalar): Swift.Unicode.Scalar;
    /**
     * Remove the values from the specified string from the 
.
     * @paramLabel _
     */
    remove(param1: Swift.Unicode.Scalar): Swift.Unicode.Scalar;
    /**
     * @paramLabel _
     */
    contains(param1: Swift.Unicode.Scalar): Swift.Bool;
    /**
     * Returns a union of the 
 with another 
.
     * @paramLabel _
     */
    union(param1: Foundation.CharacterSet): Foundation.CharacterSet;
    /**
     * Sets the value to a union of the 
 with another 
.
     * @paramLabel _
     */
    formUnion(param1: Foundation.CharacterSet): void;
    /**
     * Returns an intersection of the 
 with another 
.
     * @paramLabel _
     */
    intersection(param1: Foundation.CharacterSet): Foundation.CharacterSet;
    /**
     * Sets the value to an intersection of the 
 with another 
.
     * @paramLabel _
     */
    formIntersection(param1: Foundation.CharacterSet): void;
    /**
     * Returns a 
 created by removing elements in 
 from 
.
     * @paramLabel _
     */
    subtracting(param1: Foundation.CharacterSet): Foundation.CharacterSet;
    /**
     * @paramLabel _
     */
    subtract(param1: Foundation.CharacterSet): void;
    /**
     * Returns an exclusive or of the 
 with another 
.
     * @paramLabel _
     */
    symmetricDifference(param1: Foundation.CharacterSet): Foundation.CharacterSet;
    /**
     * Sets the value to an exclusive or of the 
 with another 
.
     * @paramLabel _
     */
    formSymmetricDifference(param1: Foundation.CharacterSet): void;
    /**
     * Returns true if 
 is a superset of 
.
     * @paramLabel of
     */
    isSuperset(of: Foundation.CharacterSet): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the date interval.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the character set.
     */
    description: Swift.String
    /**
     * A textual description of the character set suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}