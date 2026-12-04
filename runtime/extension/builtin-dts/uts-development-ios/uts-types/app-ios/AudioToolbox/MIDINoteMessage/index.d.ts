import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a MIDI note.
 */
export class MIDINoteMessage{
    constructor();
    /**
     * @paramLabel channel
     * @paramLabel note
     * @paramLabel velocity
     * @paramLabel releaseVelocity
     * @paramLabel duration
     */
    constructor(channel: Swift.UInt8, note: Swift.UInt8, velocity: Swift.UInt8, releaseVelocity: Swift.UInt8, duration: Swift.Float);
}