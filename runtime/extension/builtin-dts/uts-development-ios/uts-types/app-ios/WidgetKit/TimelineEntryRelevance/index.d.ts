import * as WidgetKit from 'WidgetKit';
import * as Swift from 'Swift';

/**
 * An object that describes the relative importance of a timeline entry
 
compared to other entries in the current and past timelines.
 */
export class TimelineEntryRelevance{
    /**
     * A value that indicates the relevance of an entry compared to other
 
entries in the current and past timelines.
     */
    score: Swift.Float
    /**
     * The number of seconds, following an entry’s date, that WidgetKit considers
 
the widget for rotation to the top of the stack.
     */
    duration: Swift.Double
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel score
     * @paramLabel duration
     */
    constructor(score: Swift.Float, duration: Swift.Double);
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}