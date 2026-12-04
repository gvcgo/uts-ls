import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a tempo change to a specific beats-per-minute value.
 */
export class AVExtendedTempoEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates an extended tempo event.
     * @paramLabel tempo
     */
    constructor(tempo: Swift.Double);
    /**
     * The tempo in beats per minute as a positive value.
     */
    tempo: Swift.Double
    /**
     * Creates an extended tempo event.
     */
    constructor();
}