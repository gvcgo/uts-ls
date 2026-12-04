import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that converts streams of audio between formats.
 */
export class AVAudioConverter extends ObjectiveC.NSObject{
    /**
     * Creates an audio converter object from the specified input and output formats.
     * @paramLabel from
     * @paramLabel to
     */
    constructor(from: AVFAudio.AVAudioFormat, to: AVFAudio.AVAudioFormat);
    /**
     * Resets the converter so you can convert a new audio stream.
     */
    reset(): void;
    /**
     * The format of the input audio stream.
     */
    inputFormat: AVFAudio.AVAudioFormat
    /**
     * The format of the output audio stream.
     */
    outputFormat: AVFAudio.AVAudioFormat
    /**
     * An array of integers that indicates which input to derive each output from.
     */
    channelMap: Foundation.NSNumber[]
    /**
     * An object that contains metadata for encoders and decoders.
     */
    magicCookie: Foundation.Data
    /**
     * A Boolean value that indicates whether the framework mixes the channels instead of remapping.
     */
    downmix: Swift.Bool
    /**
     * A Boolean value that indicates whether dither is on.
     */
    dither: Swift.Bool
    /**
     * A sample rate converter algorithm key value.
     */
    sampleRateConverterQuality: Swift.Int
    /**
     * The priming method the sample rate converter or decoder uses.
     */
    sampleRateConverterAlgorithm: Swift.String
    /**
     * The priming method the sample rate converter or decoder uses.
     */
    primeMethod: AVFAudio.AVAudioConverterPrimeMethod
    /**
     * The number of priming frames the converter uses.
     */
    primeInfo: AVFAudio.AVAudioConverterPrimeInfo
    /**
     * Performs a basic conversion between audio formats that doesn’t involve converting codecs or sample rates.
     * @paramLabel to
     * @paramLabel from
     */
    convert(to: AVFAudio.AVAudioPCMBuffer, from: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * Performs a basic conversion between audio formats that doesn’t involve converting codecs or sample rates.
     * @paramLabel to
     * @paramLabel error
     * @paramLabel withInputFrom
     */
    convert(to: AVFAudio.AVAudioBuffer, error: Swift.AutoreleasingUnsafeMutablePointer, withInputFrom: (param0: [Swift.UInt32, Swift.UnsafeMutablePointer<AVFAudio.AVAudioConverterInputStatus>])=> AVFAudio.AVAudioBuffer): AVFAudio.AVAudioConverterOutputStatus;
    /**
     * Creates an audio converter object from the specified input and output formats.
     */
    constructor();
    /**
     * The bit rate, in bits per second.
     */
    bitRate: Swift.Int
    /**
     * A key value constant the framework uses during encoding.
     */
    bitRateStrategy: Swift.String
    /**
     * The maximum size of an output packet, in bytes.
     */
    maximumOutputPacketSize: Swift.Int
    /**
     * An array of all bit rates the codec provides when encoding.
     */
    availableEncodeBitRates: Foundation.NSNumber[]
    /**
     * An array of bit rates the framework applies during encoding according to the current formats and settings.
     */
    applicableEncodeBitRates: Foundation.NSNumber[]
    /**
     * An array of all output sample rates the codec provides when encoding.
     */
    availableEncodeSampleRates: Foundation.NSNumber[]
    /**
     * An array of output sample rates that the converter applies according to the current formats and settings, when encoding.
     */
    applicableEncodeSampleRates: Foundation.NSNumber[]
    /**
     * An array of all output channel layout tags the codec provides when encoding.
     */
    availableEncodeChannelLayoutTags: Foundation.NSNumber[]
}