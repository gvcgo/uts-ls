import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A mutable string with associated attributes (such as visual style, hyperlinks, or accessibility data) for portions of its text.
 */
export class NSMutableAttributedString extends Foundation.NSAttributedString{
    /**
     * Replaces the characters and attributes in a given range with the characters and attributes of the given attributed string.
     * @paramLabel in
     * @paramLabel with
     */
    replaceCharacters(_in: Foundation._NSRange, _with: Swift.String): void;
    /**
     * Sets the attributes for the characters in the specified range to the specified attributes.
     * @paramLabel _
     * @paramLabel range
     */
    setAttributes(param1: , range: Foundation._NSRange): void;
    constructor();
    /**
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * @paramLabel string
     * @paramLabel attributes
     */
    constructor(_string: Swift.String, attributes: );
    /**
     * @paramLabel attributedString
     */
    constructor(attributedString: Foundation.NSAttributedString);
    /**
     * The character contents of the receiver as an 
 object.
     */
    mutableString: Foundation.NSMutableString
    /**
     * Adds an attribute with the given name and value to the characters in the specified range.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel range
     */
    addAttribute(param1: Foundation.NSAttributedString.Key, value: any, range: Foundation._NSRange): void;
    /**
     * Adds the given collection of attributes to the characters in the specified range.
     * @paramLabel _
     * @paramLabel range
     */
    addAttributes(param1: , range: Foundation._NSRange): void;
    /**
     * Removes the named attribute from the characters in the specified range.
     * @paramLabel _
     * @paramLabel range
     */
    removeAttribute(param1: Foundation.NSAttributedString.Key, range: Foundation._NSRange): void;
    /**
     * Replaces the characters and attributes in a given range with the characters and attributes of the given attributed string.
     * @paramLabel in
     * @paramLabel with
     */
    replaceCharacters(_in: Foundation._NSRange, _with: Foundation.NSAttributedString): void;
    /**
     * Inserts the characters and attributes of the given attributed string into the receiver at the given index.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: Foundation.NSAttributedString, at: Swift.Int): void;
    /**
     * Adds the characters and attributes of a given attributed string to the end of the receiver.
     * @paramLabel _
     */
    append(param1: Foundation.NSAttributedString): void;
    /**
     * Deletes the characters in the given range along with their associated attributes.
     * @paramLabel in
     */
    deleteCharacters(_in: Foundation._NSRange): void;
    /**
     * Replaces the receiver’s entire contents with the characters and attributes of the given attributed string.
     * @paramLabel _
     */
    setAttributedString(param1: Foundation.NSAttributedString): void;
    /**
     * Overridden by subclasses to buffer or optimize a series of changes to the receiver’s characters or attributes, until it receives a matching 
 message, upon which it can consolidate changes and notify any observers that it has changed.
     */
    beginEditing(): void;
    /**
     * Overridden by subclasses to consolidate changes made since a previous 
 message and to notify any observers of the changes.
     */
    endEditing(): void;
}