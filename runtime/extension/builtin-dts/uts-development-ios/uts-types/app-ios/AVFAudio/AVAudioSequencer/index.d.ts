export * from "./InfoDictionaryKey"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that plays audio from a collection of MIDI events the system organizes into music tracks.
 */
export class AVAudioSequencer extends ObjectiveC.NSObject{
    /**
     * Creates an audio sequencer that the framework attaches to an audio engine instance.
     */
    constructor();
    /**
     * Creates an audio sequencer that the framework attaches to an audio engine instance.
     * @paramLabel audioEngine
     */
    constructor(audioEngine: AVFAudio.AVAudioEngine);
    /**
     * Loads the file the URL references and adds the events to the sequence.
     * @paramLabel from
     * @paramLabel options
     */
    load(from: Foundation.URL, options: AVFAudio.AVMusicSequenceLoadOptions): void;
    /**
     * Loads the file the URL references and adds the events to the sequence.
     * @paramLabel from
     * @paramLabel options
     */
    load(from: Foundation.Data, options: AVFAudio.AVMusicSequenceLoadOptions): void;
    /**
     * Creates and writes a MIDI file from the events in the sequence.
     * @paramLabel to
     * @paramLabel smpteResolution
     * @paramLabel replaceExisting
     */
    write(to: Foundation.URL, smpteResolution: Swift.Int, replaceExisting: Swift.Bool): void;
    /**
     * Gets a data object that contains the events from the sequence.
     * @paramLabel withSMPTEResolution
     * @paramLabel error
     */
    data(withSMPTEResolution: Swift.Int, error: Swift.AutoreleasingUnsafeMutablePointer): Foundation.Data;
    /**
     * Gets the time for the specified beat position (timestamp) in the track, in seconds.
     * @paramLabel forBeats
     */
    seconds(forBeats: Swift.Double): Swift.Double;
    /**
     * Gets the beat position (timestamp) for the specified time in the track.
     * @paramLabel forSeconds
     */
    beats(forSeconds: Swift.Double): Swift.Double;
    /**
     * Reverses the order of all events in all music tracks, including the tempo track.
     */
    reverseEvents(): void;
    /**
     * Creates a new music track and appends it to the sequencer’s list.
     */
    createAndAppendTrack(): AVFAudio.AVMusicTrack;
    /**
     * Removes the music track from the sequencer.
     * @paramLabel _
     */
    removeTrack(param1: AVFAudio.AVMusicTrack): Swift.Bool;
    /**
     * Adds a callback that the sequencer calls each time it encounters a user event during playback.
     * @paramLabel _
     */
    setUserCallback(param1: (param0: [AVFAudio.AVMusicTrack, Foundation.Data, Swift.Double])=> void): void;
    /**
     * An array that contains all the tracks in the sequence.
     */
    tracks: AVFAudio.AVMusicTrack[]
    /**
     * The track that contains tempo information about the sequence.
     */
    tempoTrack: AVFAudio.AVMusicTrack
    /**
     * A dictionary that contains metadata from a sequence.
     */
    userInfo: 
    /**
     * The current playback position, in seconds.
     */
    currentPositionInSeconds: Swift.Double
    /**
     * The current playback position, in beats.
     */
    currentPositionInBeats: Swift.Double
    /**
     * A Boolean value that indicates whether the sequencer’s player is in a playing state.
     */
    isPlaying: Swift.Bool
    /**
     * The playback rate of the sequencer’s player.
     */
    rate: Swift.Float
    /**
     * Gets the host time the sequence plays at the specified position.
     * @paramLabel forBeats
     * @paramLabel error
     */
    hostTime(forBeats: Swift.Double, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.UInt64;
    /**
     * Gets the beat position (timestamp) for the specified time in the track.
     * @paramLabel forHostTime
     * @paramLabel error
     */
    beats(forHostTime: Swift.UInt64, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.Double;
    /**
     * Gets ready to play the sequence by prerolling all events.
     */
    prepareToPlay(): void;
    /**
     * Starts the sequencer’s player.
     */
    start(): void;
    /**
     * Stops the sequencer’s player.
     */
    stop(): void;
}