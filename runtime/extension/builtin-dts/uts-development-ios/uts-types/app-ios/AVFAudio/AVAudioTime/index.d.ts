import * as ObjectiveC from 'ObjectiveC';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object you use to represent a moment in time.
 */
export class AVAudioTime extends ObjectiveC.NSObject{
    /**
     * Creates an audio time object with the specified timestamp and sample rate.
     * @paramLabel audioTimeStamp
     * @paramLabel sampleRate
     */
    constructor(audioTimeStamp: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, sampleRate: Swift.Double);
    /**
     * Creates an audio time object with the specified timestamp and sample rate.
     * @paramLabel hostTime
     */
    constructor(hostTime: Swift.UInt64);
    /**
     * Creates an audio time object with the specified timestamp and sample rate.
     * @paramLabel sampleTime
     * @paramLabel atRate
     */
    constructor(sampleTime: Swift.Int64, atRate: Swift.Double);
    /**
     * Creates an audio time object with the specified timestamp and sample rate.
     * @paramLabel hostTime
     * @paramLabel sampleTime
     * @paramLabel atRate
     */
    constructor(hostTime: Swift.UInt64, sampleTime: Swift.Int64, atRate: Swift.Double);
    /**
     * Converts seconds to host time.
     * @paramLabel forSeconds
     */
    static hostTime(forSeconds: Swift.Double): Swift.UInt64;
    /**
     * Converts host time to seconds.
     * @paramLabel forHostTime
     */
    static seconds(forHostTime: Swift.UInt64): Swift.Double;
    /**
     * Creates an audio time object by converting between host time and sample time.
     * @paramLabel fromAnchor
     */
    extrapolateTime(fromAnchor: AVFAudio.AVAudioTime): AVFAudio.AVAudioTime;
    /**
     * A Boolean value that indicates whether the host time value is valid.
     */
    isHostTimeValid: Swift.Bool
    /**
     * The host time.
     */
    hostTime: Swift.UInt64
    /**
     * A Boolean value that indicates whether the sample time and sample rate properties are in a valid state.
     */
    isSampleTimeValid: Swift.Bool
    /**
     * The time as a number of audio samples that the current audio device tracks.
     */
    sampleTime: Swift.Int64
    /**
     * The sampling rate that the sample time property expresses.
     */
    sampleRate: Swift.Double
    /**
     * The time as an audio timestamp.
     */
    audioTimeStamp: CoreAudioTypes.AudioTimeStamp
    /**
     * Creates an audio time object with the specified timestamp and sample rate.
     */
    constructor();
}