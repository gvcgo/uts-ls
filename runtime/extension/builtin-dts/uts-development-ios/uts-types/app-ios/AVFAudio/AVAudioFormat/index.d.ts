import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that describes the representation of an audio format.
 */
export class AVAudioFormat extends ObjectiveC.NSObject{
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel streamDescription
     */
    constructor(streamDescription: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel streamDescription
     * @paramLabel channelLayout
     */
    constructor(streamDescription: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, channelLayout: AVFAudio.AVAudioChannelLayout);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel standardFormatWithSampleRate
     * @paramLabel channels
     */
    constructor(standardFormatWithSampleRate: Swift.Double, channels: Swift.UInt32);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel standardFormatWithSampleRate
     * @paramLabel channelLayout
     */
    constructor(standardFormatWithSampleRate: Swift.Double, channelLayout: AVFAudio.AVAudioChannelLayout);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel commonFormat
     * @paramLabel sampleRate
     * @paramLabel channels
     * @paramLabel interleaved
     */
    constructor(commonFormat: AVFAudio.AVAudioCommonFormat, sampleRate: Swift.Double, channels: Swift.UInt32, interleaved: Swift.Bool);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel commonFormat
     * @paramLabel sampleRate
     * @paramLabel interleaved
     * @paramLabel channelLayout
     */
    constructor(commonFormat: AVFAudio.AVAudioCommonFormat, sampleRate: Swift.Double, interleaved: Swift.Bool, channelLayout: AVFAudio.AVAudioChannelLayout);
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel settings
     */
    constructor(settings: );
    /**
     * Creates an audio format instance from a Core Media audio format description.
     * @paramLabel cmAudioFormatDescription
     */
    constructor(cmAudioFormatDescription: CoreMedia.CMFormatDescription);
    /**
     * Indicates whether the audio format instance and a specified object are functionally equivalent.
     * @paramLabel _
     */
    isEqual(param1: any): Swift.Bool;
    /**
     * A Boolean value that indicates whether the format is in a deinterleaved native-endian float state.
     */
    isStandard: Swift.Bool
    /**
     * The common format identifier instance.
     */
    commonFormat: AVFAudio.AVAudioCommonFormat
    /**
     * The number of channels of audio data.
     */
    channelCount: Swift.UInt32
    /**
     * The audio format sampling rate, in hertz.
     */
    sampleRate: Swift.Double
    /**
     * A Boolean value that indicates whether the samples mix into one stream.
     */
    isInterleaved: Swift.Bool
    /**
     * The audio format properties of a stream of audio data.
     */
    streamDescription: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>
    /**
     * The underlying audio channel layout.
     */
    channelLayout: AVFAudio.AVAudioChannelLayout
    /**
     * An object that contains metadata that encoders and decoders require.
     */
    magicCookie: Foundation.Data
    /**
     * A dictionary that represents the format as a dictionary using audio setting keys.
     */
    settings: 
    /**
     * The audio format description to use with Core Media APIs.
     */
    formatDescription: CoreMedia.CMFormatDescription
    /**
     * Creates an audio format instance from a Core Media audio format description.
     */
    constructor();
}