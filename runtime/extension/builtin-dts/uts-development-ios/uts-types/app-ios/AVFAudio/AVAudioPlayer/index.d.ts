import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that plays audio data from a file or buffer.
 */
export class AVAudioPlayer extends ObjectiveC.NSObject{
    /**
     * Creates a player to play in-memory audio data of a particular type.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Creates a player to play in-memory audio data of a particular type.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Creates a player to play in-memory audio data of a particular type.
     * @paramLabel contentsOf
     * @paramLabel fileTypeHint
     */
    constructor(contentsOf: Foundation.URL, fileTypeHint: Swift.String);
    /**
     * Creates a player to play in-memory audio data of a particular type.
     * @paramLabel data
     * @paramLabel fileTypeHint
     */
    constructor(data: Foundation.Data, fileTypeHint: Swift.String);
    /**
     * Prepares the player for audio playback.
     */
    prepareToPlay(): Swift.Bool;
    /**
     * Plays audio asynchronously, starting at a specified point in the audio output device’s timeline.
     */
    play(): Swift.Bool;
    /**
     * Plays audio asynchronously, starting at a specified point in the audio output device’s timeline.
     * @paramLabel atTime
     */
    play(atTime: Swift.Double): Swift.Bool;
    /**
     * Pauses audio playback.
     */
    pause(): void;
    /**
     * Stops playback and undoes the setup the system requires for playback.
     */
    stop(): void;
    /**
     * A Boolean value that indicates whether the player is currently playing audio.
     */
    isPlaying: Swift.Bool
    /**
     * The number of audio channels in the player’s audio.
     */
    numberOfChannels: Swift.Int
    /**
     * The total duration, in seconds, of the player’s audio.
     */
    duration: Swift.Double
    /**
     * The delegate object for the audio player.
     */
    delegate: AVFAudio.AVAudioPlayerDelegate
    /**
     * The URL of the audio file.
     */
    url: Foundation.URL
    /**
     * The audio data associated with the player.
     */
    data: Foundation.Data
    /**
     * The audio player’s stereo pan position.
     */
    pan: Swift.Float
    /**
     * The audio player’s volume relative to other audio output.
     */
    volume: Swift.Float
    /**
     * Changes the audio player’s volume over a duration of time.
     * @paramLabel _
     * @paramLabel fadeDuration
     */
    setVolume(param1: Swift.Float, fadeDuration: Swift.Double): void;
    /**
     * A Boolean value that indicates whether you can adjust the playback rate of the audio player.
     */
    enableRate: Swift.Bool
    /**
     * The audio player’s playback rate.
     */
    rate: Swift.Float
    /**
     * The current playback time, in seconds, within the audio timeline.
     */
    currentTime: Swift.Double
    /**
     * The time value, in seconds, of the audio output device’s clock.
     */
    deviceCurrentTime: Swift.Double
    /**
     * The number of times the audio repeats playback.
     */
    numberOfLoops: Swift.Int
    /**
     * A dictionary that provides information about the player’s audio data.
     */
    settings: 
    /**
     * The format of the player’s audio data.
     */
    format: AVFAudio.AVAudioFormat
    /**
     * A Boolean value that indicates whether the player is able to generate audio-level metering data.
     */
    isMeteringEnabled: Swift.Bool
    /**
     * Refreshes the average and peak power values for all channels of an audio player.
     */
    updateMeters(): void;
    /**
     * Returns the peak power, in decibels full-scale (dBFS), for an audio channel.
     * @paramLabel forChannel
     */
    peakPower(forChannel: Swift.Int): Swift.Float;
    /**
     * Returns the average power, in decibels full-scale (dBFS), for an audio channel.
     * @paramLabel forChannel
     */
    averagePower(forChannel: Swift.Int): Swift.Float;
    /**
     * An array of channel descriptions for the audio player.
     */
    channelAssignments: AVFAudio.AVAudioSessionChannelDescription[]
    /**
     * Creates a player to play in-memory audio data of a particular type.
     */
    constructor();
}