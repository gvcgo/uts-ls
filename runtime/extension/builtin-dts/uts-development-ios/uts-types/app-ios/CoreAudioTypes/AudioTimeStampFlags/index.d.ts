import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that represents flags for a timestamp.
 */
export class AudioTimeStampFlags{
    /**
     * Creates a flag with an unsigned-integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that indicates that the sample frame time is valid.
     */
    static sampleTimeValid: CoreAudioTypes.AudioTimeStampFlags
    /**
     * A flag that indicates that the host time is valid.
     */
    static hostTimeValid: CoreAudioTypes.AudioTimeStampFlags
    /**
     * A flag that indicates that the rate scalar is valid.
     */
    static rateScalarValid: CoreAudioTypes.AudioTimeStampFlags
    /**
     * A flag that indicates that the word clock time is valid.
     */
    static wordClockTimeValid: CoreAudioTypes.AudioTimeStampFlags
    /**
     * A flag that indicates that the SMPTE time is valid.
     */
    static smpteTimeValid: CoreAudioTypes.AudioTimeStampFlags
    /**
     * A flag that indicates that the sample frame time and the host time are valid.
     */
    static sampleHostTimeValid: CoreAudioTypes.AudioTimeStampFlags
}