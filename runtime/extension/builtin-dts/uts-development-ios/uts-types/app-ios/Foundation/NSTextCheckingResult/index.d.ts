export * from "./CheckingType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An occurrence of textual content found during the analysis of a block of text, such as when matching a regular expression.
 */
export class NSTextCheckingResult extends ObjectiveC.NSObject{
    /**
     * Returns the text checking result type that the receiver represents.
     */
    resultType: Foundation.NSTextCheckingResult.CheckingType
    /**
     * Returns the range of the result that the receiver represents.
     */
    range: Foundation._NSRange
    constructor();
    /**
     * The detected orthography of a type checking result.
     */
    orthography: Foundation.NSOrthography
    /**
     * The details of a located grammatical type checking result.
     */
    grammarDetails: []
    /**
     * The date component of a type checking result.
     */
    date: Foundation.Date
    /**
     * The time zone component of a type checking result.
     */
    timeZone: Foundation.TimeZone
    /**
     * The duration component of a type checking result.
     */
    duration: Swift.Double
    /**
     * A dictionary containing the components of a type checking result.
     */
    components: 
    /**
     * The URL of a type checking result.
     */
    url: Foundation.URL
    /**
     * A replacement string from one of a number of replacement checking results.
     */
    replacementString: Swift.String
    alternativeStrings: Swift.String[]
    /**
     * The regular expression of a type checking result.
     */
    regularExpression: Foundation.NSRegularExpression
    /**
     * The phone number of a type checking result.
     */
    phoneNumber: Swift.String
    /**
     * Returns the number of ranges.
     */
    numberOfRanges: Swift.Int
    /**
     * Returns the result type that the range represents.
     * @paramLabel at
     */
    range(at: Swift.Int): Foundation._NSRange;
    /**
     * Returns the result type that the range represents.
     * @paramLabel withName
     */
    range(withName: Swift.String): Foundation._NSRange;
    /**
     * Returns a new text checking result after adjusting the ranges as specified by the offset.
     * @paramLabel offset
     */
    adjustingRanges(offset: Swift.Int): Foundation.NSTextCheckingResult;
    /**
     * The address dictionary of a type checking result.
     */
    addressComponents: 
    /**
     * Creates and returns a text checking result with the specified orthography.
     * @paramLabel range
     * @paramLabel orthography
     */
    static orthographyCheckingResult(range: Foundation._NSRange, orthography: Foundation.NSOrthography): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the range of a misspelled word.
     * @paramLabel range
     */
    static spellCheckingResult(range: Foundation._NSRange): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified array of grammatical errors.
     * @paramLabel range
     * @paramLabel details
     */
    static grammarCheckingResult(range: Foundation._NSRange, details: []): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified date, time zone, and duration.
     * @paramLabel range
     * @paramLabel date
     */
    static dateCheckingResult(range: Foundation._NSRange, date: Foundation.Date): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified date, time zone, and duration.
     * @paramLabel range
     * @paramLabel date
     * @paramLabel timeZone
     * @paramLabel duration
     */
    static dateCheckingResult(range: Foundation._NSRange, date: Foundation.Date, timeZone: Foundation.TimeZone, duration: Swift.Double): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified address components.
     * @paramLabel range
     * @paramLabel components
     */
    static addressCheckingResult(range: Foundation._NSRange, components: ): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified URL.
     * @paramLabel range
     * @paramLabel url
     */
    static linkCheckingResult(range: Foundation._NSRange, url: Foundation.URL): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified quote-balanced replacement string.
     * @paramLabel range
     * @paramLabel replacementString
     */
    static quoteCheckingResult(range: Foundation._NSRange, replacementString: Swift.String): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified dash corrected replacement string.
     * @paramLabel range
     * @paramLabel replacementString
     */
    static dashCheckingResult(range: Foundation._NSRange, replacementString: Swift.String): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified replacement string. 
     * @paramLabel range
     * @paramLabel replacementString
     */
    static replacementCheckingResult(range: Foundation._NSRange, replacementString: Swift.String): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result after detecting a possible correction.
     * @paramLabel range
     * @paramLabel replacementString
     */
    static correctionCheckingResult(range: Foundation._NSRange, replacementString: Swift.String): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result after detecting a possible correction.
     * @paramLabel range
     * @paramLabel replacementString
     * @paramLabel alternativeStrings
     */
    static correctionCheckingResult(range: Foundation._NSRange, replacementString: Swift.String, alternativeStrings: Swift.String[]): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a type checking result with the specified regular expression data. 
     * @paramLabel ranges
     * @paramLabel count
     * @paramLabel regularExpression
     */
    static regularExpressionCheckingResult(ranges: Swift.UnsafeMutablePointer<Foundation._NSRange>, count: Swift.Int, regularExpression: Foundation.NSRegularExpression): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified phone number.
     * @paramLabel range
     * @paramLabel phoneNumber
     */
    static phoneNumberCheckingResult(range: Foundation._NSRange, phoneNumber: Swift.String): Foundation.NSTextCheckingResult;
    /**
     * Creates and returns a text checking result with the specified transit information.
     * @paramLabel range
     * @paramLabel components
     */
    static transitInformationCheckingResult(range: Foundation._NSRange, components: ): Foundation.NSTextCheckingResult;
}