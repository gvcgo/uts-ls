import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a note-on event with extended parameters.
 */
export class ExtendedNoteOnEvent{
    constructor();
    /**
     * @paramLabel instrumentID
     * @paramLabel groupID
     * @paramLabel duration
     * @paramLabel extendedParams
     */
    constructor(instrumentID: Swift.UInt32, groupID: Swift.UInt32, duration: Swift.Float, extendedParams: AudioToolbox.MusicDeviceNoteParams);
}