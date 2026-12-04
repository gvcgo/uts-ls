import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A collection of music events that you can offset, set to a muted state, modify independently from other track events, and send to a specified destination.
 */
export class AVMusicTrack extends ObjectiveC.NSObject{
    /**
     * The audio unit that receives the track’s events.
     */
    destinationAudioUnit: AVFAudio.AVAudioUnit
    /**
     * The MIDI endpoint you specify as the track’s target.
     */
    destinationMIDIEndpoint: Swift.UInt32
    /**
     * The timestamp range for the loop, in beats.
     */
    loopRange: AVFAudio._AVBeatRange
    /**
     * A Boolean value that indicates whether the track is in a looping state.
     */
    isLoopingEnabled: Swift.Bool
    /**
     * The number of times the track’s loop repeats.
     */
    numberOfLoops: Swift.Int
    /**
     * The offset of the track’s start time, in beats.
     */
    offsetTime: Swift.Double
    /**
     * A Boolean value that indicates whether the track is in a muted state.
     */
    isMuted: Swift.Bool
    /**
     * A Boolean value that indicates whether the track is in a soloed state.
     */
    isSoloed: Swift.Bool
    /**
     * The total duration of the track, in beats.
     */
    lengthInBeats: Swift.Double
    /**
     * The total duration of the track, in seconds.
     */
    lengthInSeconds: Swift.Double
    /**
     * The time resolution value for the sequence, in ticks (pulses) per quarter note.
     */
    timeResolution: Swift.Int
    constructor();
    /**
     * A Boolean value that indicates whether the track is an automation track.
     */
    usesAutomatedParameters: Swift.Bool
    /**
     * Adds a music event to a track at the time you specify.
     * @paramLabel _
     * @paramLabel at
     */
    addEvent(param1: AVFAudio.AVMusicEvent, at: Swift.Double): void;
    /**
     * Moves the beat location of all events in the given beat range by the amount you specify.
     * @paramLabel in
     * @paramLabel by
     */
    moveEvents(_in: AVFAudio._AVBeatRange, by: Swift.Double): void;
    /**
     * Removes all events in the given beat range from the music track.
     * @paramLabel in
     */
    clearEvents(_in: AVFAudio._AVBeatRange): void;
    /**
     * Splices all events in the beat range from the music track.
     * @paramLabel in
     */
    cutEvents(_in: AVFAudio._AVBeatRange): void;
    /**
     * Copies the events from the source track and splices them into the current music track.
     * @paramLabel in
     * @paramLabel from
     * @paramLabel insertAt
     */
    copyEvents(_in: AVFAudio._AVBeatRange, from: AVFAudio.AVMusicTrack, insertAt: Swift.Double): void;
    /**
     * Copies the events from the source track and merges them into the current music track.
     * @paramLabel in
     * @paramLabel from
     * @paramLabel mergeAt
     */
    copyAndMergeEvents(_in: AVFAudio._AVBeatRange, from: AVFAudio.AVMusicTrack, mergeAt: Swift.Double): void;
    /**
     * Iterates through the music events within the track.
     * @paramLabel in
     * @paramLabel using
     */
    enumerateEvents(_in: AVFAudio._AVBeatRange, using: (param0: [AVFAudio.AVMusicEvent, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
}