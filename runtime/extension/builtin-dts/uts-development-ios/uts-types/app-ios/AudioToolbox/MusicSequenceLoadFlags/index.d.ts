import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Flags used to configure the behavior of the 
 and 
 functions.
 */
export class MusicSequenceLoadFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static smf_PreserveTracks: AudioToolbox.MusicSequenceLoadFlags
    /**
     * If this flag is set the resultant Sequence will contain a tempo track, 1 track for each MIDI Channel that is found in the SMF, 1 track for SysEx or MetaEvents - and this will be the last track in the sequence after the LoadSMFWithFlags calls.
     */
    static smf_ChannelsToTracks: AudioToolbox.MusicSequenceLoadFlags
}