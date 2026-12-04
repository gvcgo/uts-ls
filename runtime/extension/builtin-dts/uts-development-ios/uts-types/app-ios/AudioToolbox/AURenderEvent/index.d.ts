import * as AudioToolbox from 'AudioToolbox';

/**
 * A union of the various specific render event types.
 */
export class AURenderEvent{
    /**
     * @paramLabel head
     */
    constructor(head: AudioToolbox.AURenderEventHeader);
    /**
     * @paramLabel parameter
     */
    constructor(parameter: AudioToolbox.AUParameterEvent);
    /**
     * @paramLabel MIDI
     */
    constructor(MIDI: AudioToolbox.AUMIDIEvent);
    /**
     * @paramLabel MIDIEventsList
     */
    constructor(MIDIEventsList: AudioToolbox.AUMIDIEventList);
    constructor();
}