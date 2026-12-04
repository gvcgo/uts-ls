import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A set of constants that describe the codecs the system supports for video capture.
 */
export class AVVideoCodecType{
    /**
     * Creates a codec type from its raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The HEVC video codec.
     */
    static hevc: AVFoundation.AVVideoCodecType
    /**
     * The H.264 video codec.
     */
    static h264: AVFoundation.AVVideoCodecType
    /**
     * The JPEG video codec.
     */
    static jpeg: AVFoundation.AVVideoCodecType
    /**
     * The Apple ProRes 4444 video codec.
     */
    static proRes4444: AVFoundation.AVVideoCodecType
    /**
     * The Apple ProRes 422 video codec.
     */
    static proRes422: AVFoundation.AVVideoCodecType
    /**
     * The Apple ProRes 422 HQ video codec.
     */
    static proRes422HQ: AVFoundation.AVVideoCodecType
    /**
     * The Apple ProRes 422 LT video codec.
     */
    static proRes422LT: AVFoundation.AVVideoCodecType
    /**
     * The Apple ProRes 422 Proxy video codec.
     */
    static proRes422Proxy: AVFoundation.AVVideoCodecType
    /**
     * The HEVC video codec that supports an alpha channel.
     */
    static hevcWithAlpha: AVFoundation.AVVideoCodecType
}