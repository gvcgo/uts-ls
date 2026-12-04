import * as Swift from 'Swift';

/**
 * A representation of high precision time.
 */
export class Duration{
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel secondsComponent
     * @paramLabel attosecondsComponent
     */
    constructor(secondsComponent: Swift.Int64, attosecondsComponent: Swift.Int64);
    /**
     * The composite components of the 
.
     */
    components: [Swift.Int64, Swift.Int64]
    /**
     * Construct a 
 given a number of seconds represented as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static seconds<T>(param1: T): Swift.Duration;
    /**
     * Construct a 
 given a number of seconds represented as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static seconds(param1: Swift.Double): Swift.Duration;
    /**
     * Construct a 
 given a number of seconds milliseconds as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static milliseconds<T>(param1: T): Swift.Duration;
    /**
     * Construct a 
 given a number of seconds milliseconds as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static milliseconds(param1: Swift.Double): Swift.Duration;
    /**
     * Construct a 
 given a number of seconds microseconds as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static microseconds<T>(param1: T): Swift.Duration;
    /**
     * Construct a 
 given a number of seconds microseconds as a
 
 by converting the value into the closest attosecond scale value.
     * @paramLabel _
     */
    static microseconds(param1: Swift.Double): Swift.Duration;
    /**
     * @paramLabel _
     */
    static nanoseconds<T>(param1: T): Swift.Duration;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * The zero value.
     */
    static zero: Swift.Duration
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}