import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The capitalization formatting context used when formatting dates and times.
 */
export class FormatStyleCapitalizationContext{
    static unknown: Foundation.FormatStyleCapitalizationContext
    static standalone: Foundation.FormatStyleCapitalizationContext
    static listItem: Foundation.FormatStyleCapitalizationContext
    static beginningOfSentence: Foundation.FormatStyleCapitalizationContext
    static middleOfSentence: Foundation.FormatStyleCapitalizationContext
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}