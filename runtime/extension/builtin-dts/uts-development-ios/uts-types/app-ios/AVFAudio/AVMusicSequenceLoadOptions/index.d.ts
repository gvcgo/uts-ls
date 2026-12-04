import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A structure that defines whether data on different MIDI channels map to multiple tracks, or whether the framework preserves the tracks as they are.
 */
export class AVMusicSequenceLoadOptions{
    /**
     * Creates a new instance with the raw value you specify.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that represents data on different MIDI channels mapped to multiple tracks.
     */
    static smf_ChannelsToTracks: AVFAudio.AVMusicSequenceLoadOptions
}