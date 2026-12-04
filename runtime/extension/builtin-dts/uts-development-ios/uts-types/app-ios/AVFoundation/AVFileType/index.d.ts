import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * The uniform type identifiers for various file formats.
 */
export class AVFileType{
    /**
     * Creates a file type from its raw string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a file type from its raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The UTI for the QuickTime movie file format.
     */
    static mov: AVFoundation.AVFileType
    /**
     * The UTI for the MPEG-4 file format.
     */
    static mp4: AVFoundation.AVFileType
    /**
     * The UTI for the iTunes video file format.
     */
    static m4v: AVFoundation.AVFileType
    /**
     * The UTI for the Apple m4a audio file format.
     */
    static m4a: AVFoundation.AVFileType
    /**
     * The UTI for the 3GPP file format.
     */
    static mobile3GPP: AVFoundation.AVFileType
    /**
     * The UTI for the 3GPP2 file format.
     */
    static mobile3GPP2: AVFoundation.AVFileType
    /**
     * The UTI for the Core Audio Format.
     */
    static caf: AVFoundation.AVFileType
    /**
     * The UTI for the WAVE audio file format.
     */
    static wav: AVFoundation.AVFileType
    /**
     * The UTI for the AIFF audio file format.
     */
    static aiff: AVFoundation.AVFileType
    /**
     * The UTI for the AIFC audio file format.
     */
    static aifc: AVFoundation.AVFileType
    /**
     * The UTI for the adaptive multirate audio file format.
     */
    static amr: AVFoundation.AVFileType
    /**
     * The UTI for the MPEG Audio Layer III file format.
     */
    static mp3: AVFoundation.AVFileType
    /**
     * The UTI for the Sun/NeXT audio file format.
     */
    static au: AVFoundation.AVFileType
    /**
     * The UTI for the AC3 audio file format.
     */
    static ac3: AVFoundation.AVFileType
    /**
     * The UTI for the enhanced AC3 audio file format.
     */
    static eac3: AVFoundation.AVFileType
    /**
     * The UTI for the JPEG (JFIF) format.
     */
    static jpg: AVFoundation.AVFileType
    /**
     * The UTI for the Adobe Digital Negative file format.
     */
    static dng: AVFoundation.AVFileType
    /**
     * The UTI for the high-efficiency image file format that contains HEVC compressed images.
     */
    static heic: AVFoundation.AVFileType
    /**
     * The UTI for the high-efficiency image file format that contains H.264 compressed images.
     */
    static avci: AVFoundation.AVFileType
    /**
     * The UTI for the high-efficiency image file format that contains compressed images from any codec.
     */
    static heif: AVFoundation.AVFileType
    /**
     * The UTI for the tagged image file format.
     */
    static tif: AVFoundation.AVFileType
}