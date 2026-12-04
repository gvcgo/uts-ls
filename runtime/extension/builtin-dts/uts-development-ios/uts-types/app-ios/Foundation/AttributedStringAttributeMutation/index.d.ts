import * as Foundation from 'Foundation';

/**
 * A protocol that defines in-place mutations for attributes in an attributed string.
 */
export interface AttributedStringAttributeMutation{
    /**
     * Sets the attributed string’s attributes to those in a specified attribute container.
     * @paramLabel _
     */
    setAttributes<AttributedStringAttributeMutation>(param1: Foundation.AttributeContainer): void;
    /**
     * Merges the attributed string’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    mergeAttributes<AttributedStringAttributeMutation>(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): void;
    /**
     * Replaces the attributed string’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel with
     */
    replaceAttributes<AttributedStringAttributeMutation>(param1: Foundation.AttributeContainer, _with: Foundation.AttributeContainer): void;
}