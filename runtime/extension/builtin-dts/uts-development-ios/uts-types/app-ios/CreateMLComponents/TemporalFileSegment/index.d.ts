import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class TemporalFileSegment{
    url: Foundation.URL
    range: Swift.Range<Swift.Double>
    /**
     * @paramLabel url
     * @paramLabel range
     */
    constructor(url: Foundation.URL, range: Swift.Range<Swift.Double>);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}