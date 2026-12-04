import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that provides common functionality to attributed strings and attributed substrings.
 */
export interface AttributedStringProtocol<AttributedStringProtocol> extends Hashable, Equatable, CustomStringConvertible, AttributedStringAttributeMutation{
    /**
     * The position of the first character in a nonempty attributed string.
     */
    startIndex: Foundation.AttributedString.Index
    /**
     * A string’s past-the-end position — the position one greater than the last valid subscript argument.
     */
    endIndex: Foundation.AttributedString.Index
    /**
     * The attributed runs of the attributed string, as a view into the underlying string.
     */
    runs: Foundation.AttributedString.Runs
    /**
     * The characters of the attributed string, as a view into the underlying string.
     */
    characters: Foundation.AttributedString.CharacterView
    /**
     * The Unicode scalars of the attributed string, as a view into the underlying string.
     */
    unicodeScalars: Foundation.AttributedString.UnicodeScalarView
    /**
     * Returns an attributed string by setting the attributed string’s attributes to those in a specified attribute container.
     * @paramLabel _
     */
    settingAttributes<AttributedStringProtocol>(param1: Foundation.AttributeContainer): Foundation.AttributedString;
    /**
     * Returns an attributed string by merging the attributed string’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    mergingAttributes<AttributedStringProtocol>(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): Foundation.AttributedString;
    /**
     * Returns an attributed string by replacing occurrences of attributes in one attribute container with those in another attribute container.
     * @paramLabel _
     * @paramLabel with
     */
    replacingAttributes<AttributedStringProtocol>(param1: Foundation.AttributeContainer, _with: Foundation.AttributeContainer): Foundation.AttributedString;
    description: Swift.String
    /**
     * @paramLabel into
     */
    hash<AttributedStringProtocol>(into: Swift.Hasher): void;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel afterCharacter
     */
    index<AttributedStringProtocol>(afterCharacter: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel beforeCharacter
     */
    index<AttributedStringProtocol>(beforeCharacter: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel _
     * @paramLabel offsetByCharacters
     */
    index<AttributedStringProtocol>(param1: Foundation.AttributedString.Index, offsetByCharacters: Swift.Int): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel afterUnicodeScalar
     */
    index<AttributedStringProtocol>(afterUnicodeScalar: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel beforeUnicodeScalar
     */
    index<AttributedStringProtocol>(beforeUnicodeScalar: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel _
     * @paramLabel offsetByUnicodeScalars
     */
    index<AttributedStringProtocol>(param1: Foundation.AttributedString.Index, offsetByUnicodeScalars: Swift.Int): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel afterRun
     */
    index<AttributedStringProtocol>(afterRun: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel beforeRun
     */
    index<AttributedStringProtocol>(beforeRun: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
    /**
     * Returns the position of the Unicode scalar immediately before a Unicode scalar indicated by an index.
     * @paramLabel _
     * @paramLabel offsetByRuns
     */
    index<AttributedStringProtocol>(param1: Foundation.AttributedString.Index, offsetByRuns: Swift.Int): Foundation.AttributedString.Index;
    /**
     * @paramLabel of
     * @paramLabel options
     * @paramLabel locale
     */
    range<AttributedStringProtocol, T>(of: T, options: Foundation.NSString.CompareOptions, locale: Foundation.Locale): Swift.Range<Foundation.AttributedString.Index>;
}

export namespace AttributedStringProtocol{
    
}