export * from "./Key"
export * from "./EnumerationOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A string with associated attributes (such as visual style, hyperlinks, or accessibility data) for portions of its text.
 */
export class NSAttributedString extends ObjectiveC.NSObject{
    /**
     * The character contents of the attributed string as a string.
     */
    string: Swift.String
    /**
     * Returns the attributes for the character at the specified index and, by reference, the range where the attributes apply.
     * @paramLabel at
     * @paramLabel effectiveRange
     */
    attributes(at: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): ;
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     */
    constructor();
    /**
     * The length of the attributed string.
     */
    length: Swift.Int
    /**
     * Returns the value for the attribute with the specified name of the character at the specified index and, by reference, the range where the attribute applies.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel effectiveRange
     */
    attribute(param1: Foundation.NSAttributedString.Key, at: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): any;
    /**
     * Returns an attributed string consisting of the characters and attributes within the specified range in the attributed string.
     * @paramLabel from
     */
    attributedSubstring(from: Foundation._NSRange): Foundation.NSAttributedString;
    /**
     * Returns the attributes for the character at the specified index and, by reference, the range where the attributes apply.
     * @paramLabel at
     * @paramLabel longestEffectiveRange
     * @paramLabel in
     */
    attributes(at: Swift.Int, longestEffectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, _in: Foundation._NSRange): ;
    /**
     * Returns the value for the attribute with the specified name of the character at the specified index and, by reference, the range where the attribute applies.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel longestEffectiveRange
     * @paramLabel in
     */
    attribute(param1: Foundation.NSAttributedString.Key, at: Swift.Int, longestEffectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, _in: Foundation._NSRange): any;
    /**
     * Returns a Boolean value that indicates whether the attributed string is equal to another attributed string.
     * @paramLabel to
     */
    isEqual(to: Foundation.NSAttributedString): Swift.Bool;
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel string
     * @paramLabel attributes
     */
    constructor(_string: Swift.String, attributes: );
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel attributedString
     */
    constructor(attributedString: Foundation.NSAttributedString);
    /**
     * Executes the specified closure for each range of attributes in the attributed string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel using
     */
    enumerateAttributes(_in: Foundation._NSRange, options: Foundation.NSAttributedString.EnumerationOptions, using: (param0: [, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes the specified closure for each range of a particular attribute in the attributed string. 
     * @paramLabel _
     * @paramLabel in
     * @paramLabel options
     * @paramLabel using
     */
    enumerateAttribute(param1: Foundation.NSAttributedString.Key, _in: Foundation._NSRange, options: Foundation.NSAttributedString.EnumerationOptions, using: (param0: [any, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    inflecting(): Foundation.NSAttributedString;
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel contentsOf
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel markdown
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(markdown: Foundation.Data, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel markdown
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(markdown: Swift.String, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel _
     */
    constructor(param1: Foundation.AttributedString);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: Foundation.AttributedString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Initializes a new attributed string object from the data at the specified URL.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: Foundation.AttributedString, including: S);
}