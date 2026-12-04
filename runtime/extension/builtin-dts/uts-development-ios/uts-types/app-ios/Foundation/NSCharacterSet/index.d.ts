import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a fixed set of Unicode character values that bridges to a 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSCharacterSet extends ObjectiveC.NSObject{
    /**
     * A character set containing the characters in Unicode General Category Cc and Cf.
     */
    static controlCharacters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category Zs and 
 (
).
     */
    static whitespaces: Foundation.CharacterSet
    /**
     * A character set containing characters in Unicode General Category Z*, 
 ~ 
, and 
.
     */
    static whitespacesAndNewlines: Foundation.CharacterSet
    /**
     * A character set containing the characters in the category of Decimal Numbers.
     */
    static decimalDigits: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category L* & M*.
     */
    static letters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category Ll.
     */
    static lowercaseLetters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category Lu and Lt.
     */
    static uppercaseLetters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category M*.
     */
    static nonBaseCharacters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Categories L*, M*, and N*.
     */
    static alphanumerics: Foundation.CharacterSet
    /**
     * A character set containing individual Unicode characters that can also be represented as composed character sequences (such as for letters with accents), by the definition of “standard decomposition” in version 3.2 of the Unicode character encoding standard.
     */
    static decomposables: Foundation.CharacterSet
    /**
     * A character set containing values in the category of Non-Characters or that have not yet been defined in version 3.2 of the Unicode standard.
     */
    static illegalCharacters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category P*.
     */
    static punctuationCharacters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category Lt.
     */
    static capitalizedLetters: Foundation.CharacterSet
    /**
     * A character set containing the characters in Unicode General Category S*.
     */
    static symbols: Foundation.CharacterSet
    /**
     * A character set containing the newline characters (
 ~ 
, 
, 
, and 
).
     */
    static newlines: Foundation.CharacterSet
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
     * Returns a Boolean value that indicates whether a given character is in the receiver. 
     * @paramLabel _
     */
    characterIsMember(param1: Swift.UInt16): Swift.Bool;
    /**
     * An 
 object encoding the receiver in binary format.
     */
    bitmapRepresentation: Foundation.Data
    /**
     * A character set containing only characters that don’t exist in the receiver.
     */
    inverted: Foundation.CharacterSet
    /**
     * Returns a Boolean value that indicates whether a given long character is a member of the receiver.
     * @paramLabel _
     */
    longCharacterIsMember(param1: Swift.UInt32): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver is a superset of another given character set.
     * @paramLabel of
     */
    isSuperset(of: Foundation.CharacterSet): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the receiver has at least one member in a given character plane.
     * @paramLabel _
     */
    hasMemberInPlane(param1: Swift.UInt8): Swift.Bool;
    /**
     * Returns a character set read from the bitmap representation stored in the file a given path.
     */
    constructor();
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
}