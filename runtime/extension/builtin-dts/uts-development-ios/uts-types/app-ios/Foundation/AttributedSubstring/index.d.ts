import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A portion of an attributed string.
 */
export class AttributedSubstring{
    /**
     * Creates an empty attributed substring.
     */
    constructor();
    /**
     * Returns the underlying attributed string that the attributed substring derives from.
     */
    base: Foundation.AttributedString
    /**
     * A textual representation of the instance.
     */
    description: Swift.String
    /**
     * The position of the first character in a nonempty attributed substring.
     */
    startIndex: Foundation.AttributedString.Index
    /**
     * A substring’s past-the-end position — the position one greater than the last valid subscript argument.
     */
    endIndex: Foundation.AttributedString.Index
    /**
     * Sets the attributed substring’s attributes to those in a specified attribute container.
     * @paramLabel _
     */
    setAttributes(param1: Foundation.AttributeContainer): void;
    /**
     * Merges the attributed string’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    mergeAttributes(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): void;
    /**
     * Replaces the attributed substring’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel with
     */
    replaceAttributes(param1: Foundation.AttributeContainer, _with: Foundation.AttributeContainer): void;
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
     * The hash value.
     */
    hashValue: Swift.Int
}