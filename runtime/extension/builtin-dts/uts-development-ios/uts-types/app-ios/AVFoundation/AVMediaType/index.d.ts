import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An identifier for various media types.
 */
export class AVMediaType{
    /**
     * Creates a media type with a raw string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a media type with a raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The media contains video.
     */
    static video: AVFoundation.AVMediaType
    /**
     * The media contains audio media.
     */
    static audio: AVFoundation.AVMediaType
    /**
     * The media contains text.
     */
    static text: AVFoundation.AVMediaType
    /**
     * The media contains closed-caption content.
     */
    static closedCaption: AVFoundation.AVMediaType
    /**
     * The media contains subtitles.
     */
    static subtitle: AVFoundation.AVMediaType
    /**
     * The media contains a time code.
     */
    static timecode: AVFoundation.AVMediaType
    /**
     * The media contains metadata.
     */
    static metadata: AVFoundation.AVMediaType
    /**
     * The media contains muxed media.
     */
    static muxed: AVFoundation.AVMediaType
    /**
     * The media contains metadata objects.
     */
    static metadataObject: AVFoundation.AVMediaType
    /**
     * The media contains depth data.
     */
    static depthData: AVFoundation.AVMediaType
}