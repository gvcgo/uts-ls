import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that records audio data to a file.
 */
export class AVAudioRecorder extends ObjectiveC.NSObject{
    /**
     * Creates an audio recorder with an audio format.
     * @paramLabel url
     * @paramLabel settings
     */
    constructor(url: Foundation.URL, settings: );
    /**
     * Creates an audio recorder with an audio format.
     * @paramLabel url
     * @paramLabel format
     */
    constructor(url: Foundation.URL, format: AVFAudio.AVAudioFormat);
    /**
     * Creates an audio file and prepares the system for recording.
     */
    prepareToRecord(): Swift.Bool;
    /**
     * Records audio starting at a specific time for the indicated duration.
     */
    record(): Swift.Bool;
    /**
     * Records audio starting at a specific time for the indicated duration.
     * @paramLabel atTime
     */
    record(atTime: Swift.Double): Swift.Bool;
    /**
     * Records audio starting at a specific time for the indicated duration.
     * @paramLabel forDuration
     */
    record(forDuration: Swift.Double): Swift.Bool;
    /**
     * Records audio starting at a specific time for the indicated duration.
     * @paramLabel atTime
     * @paramLabel forDuration
     */
    record(atTime: Swift.Double, forDuration: Swift.Double): Swift.Bool;
    /**
     * Pauses an audio recording.
     */
    pause(): void;
    /**
     * Stops recording and closes the audio file.
     */
    stop(): void;
    /**
     * Deletes a recorded audio file.
     */
    deleteRecording(): Swift.Bool;
    /**
     * A Boolean value that indicates whether the audio recorder is recording.
     */
    isRecording: Swift.Bool
    /**
     * The URL to which the recorder writes its data.
     */
    url: Foundation.URL
    /**
     * The settings that describe the format of the recorded audio.
     */
    settings: 
    /**
     * The format of the recorded audio.
     */
    format: AVFAudio.AVAudioFormat
    /**
     * The delegate object for the audio recorder.
     */
    delegate: AVFAudio.AVAudioRecorderDelegate
    /**
     * The time, in seconds, since the beginning of the recording.
     */
    currentTime: Swift.Double
    /**
     * The time, in seconds, of the host audio device.
     */
    deviceCurrentTime: Swift.Double
    /**
     * A Boolean value that indicates whether you’ve enabled the recorder to generate audio-level metering data.
     */
    isMeteringEnabled: Swift.Bool
    /**
     * Refreshes the average and peak power values for all channels of an audio recorder.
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
     * An array of channel descriptions associated with the audio recorder.
     */
    channelAssignments: AVFAudio.AVAudioSessionChannelDescription[]
    /**
     * Creates an audio recorder with an audio format.
     */
    constructor();
}