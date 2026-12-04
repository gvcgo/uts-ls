export * from "./MatchingFlags"
export * from "./MatchingOptions"
export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An immutable representation of a compiled regular expression that you apply to Unicode strings.  
 */
export class NSRegularExpression extends ObjectiveC.NSObject{
    /**
     * Returns an initialized NSRegularExpression instance with the specified regular expression pattern and options.
     * @paramLabel pattern
     * @paramLabel options
     */
    constructor(pattern: Swift.String, options: Foundation.NSRegularExpression.Options);
    /**
     * Returns the regular expression pattern.
     */
    pattern: Swift.String
    /**
     * Returns the options used when the regular expression option was created.
     */
    options: Foundation.NSRegularExpression.Options
    /**
     * Returns the number of capture groups in the regular expression.
     */
    numberOfCaptureGroups: Swift.Int
    /**
     * Returns a string by adding backslash escapes as necessary to protect any characters that would match as pattern metacharacters.
     * @paramLabel for
     */
    static escapedPattern(_for: Swift.String): Swift.String;
    /**
     * Returns an initialized NSRegularExpression instance with the specified regular expression pattern and options.
     */
    constructor();
    /**
     * Enumerates the string allowing the Block to handle each regular expression match.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     * @paramLabel using
     */
    enumerateMatches(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange, using: (param0: [Foundation.NSTextCheckingResult, Foundation.NSRegularExpression.MatchingFlags, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns an array containing all the matches of the regular expression in the string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     */
    matches(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange): Foundation.NSTextCheckingResult[];
    /**
     * Returns the number of matches of the regular expression within the specified range of the string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     */
    numberOfMatches(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange): Swift.Int;
    /**
     * Returns the first match of the regular expression within the specified range of the string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     */
    firstMatch(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange): Foundation.NSTextCheckingResult;
    /**
     * Returns the range of the first match of the regular expression within the specified range of the string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     */
    rangeOfFirstMatch(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange): Foundation._NSRange;
    /**
     * Returns a new string containing matching regular expressions replaced with the template string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     * @paramLabel withTemplate
     */
    stringByReplacingMatches(_in: Swift.String, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange, withTemplate: Swift.String): Swift.String;
    /**
     * Replaces regular expression matches within the mutable string using the template string.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel range
     * @paramLabel withTemplate
     */
    replaceMatches(_in: Foundation.NSMutableString, options: Foundation.NSRegularExpression.MatchingOptions, range: Foundation._NSRange, withTemplate: Swift.String): Swift.Int;
    /**
     * Used to perform template substitution for a single result for clients implementing their own replace functionality.
     * @paramLabel for
     * @paramLabel in
     * @paramLabel offset
     * @paramLabel template
     */
    replacementString(_for: Foundation.NSTextCheckingResult, _in: Swift.String, offset: Swift.Int, template: Swift.String): Swift.String;
    /**
     * Returns a template string by adding backslash escapes as necessary to protect any characters that would match as pattern metacharacters
     * @paramLabel for
     */
    static escapedTemplate(_for: Swift.String): Swift.String;
}