import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A source or destination in a MIDI thru connection.
 */
export class MIDIThruConnectionEndpoint{
    constructor();
    /**
     * @paramLabel endpointRef
     * @paramLabel uniqueID
     */
    constructor(endpointRef: Swift.UInt32, uniqueID: Swift.Int32);
}