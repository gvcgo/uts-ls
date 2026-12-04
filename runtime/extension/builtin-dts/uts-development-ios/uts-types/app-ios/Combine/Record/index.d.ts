export * from "./Recording"

import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A publisher that allows for recording a series of inputs and a completion, for later playback to each subscriber.
 */
export class Record<Output, Failure>{
    /**
     * The recorded output and completion.
     */
    recording: Combine.Record
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel record
     */
    constructor<Output, Failure>(record: (param0: (Combine.Record))=> void);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel recording
     */
    constructor<Output, Failure>(recording: Combine.Record);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel output
     * @paramLabel completion
     */
    constructor<Output, Failure>(output: Output[], completion: Combine.Subscribers.Completion<Failure>);
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<Output, Failure>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<Output, Failure>(from: Swift.Decoder);
}