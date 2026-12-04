import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines a metadata key space.
 */
export class AVMetadataKeySpace{
    /**
     * Creates a key space with a raw string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a key space with a raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The common key space.
     */
    static common: AVFoundation.AVMetadataKeySpace
    /**
     * The QuickTime user data key space.
     */
    static quickTimeUserData: AVFoundation.AVMetadataKeySpace
    /**
     * The ISO key space.
     */
    static isoUserData: AVFoundation.AVMetadataKeySpace
    /**
     * The QuickTime metadata key space.
     */
    static quickTimeMetadata: AVFoundation.AVMetadataKeySpace
    /**
     * The iTunes key space.
     */
    static iTunes: AVFoundation.AVMetadataKeySpace
    /**
     * The ID3 key space.
     */
    static id3: AVFoundation.AVMetadataKeySpace
    /**
     * The Icecast/ShoutCAST streaming key space.
     */
    static icy: AVFoundation.AVMetadataKeySpace
    /**
     * The HTTP Live Streaming key space.
     */
    static hlsDateRange: AVFoundation.AVMetadataKeySpace
    /**
     * The AudioToolbox audio file key space.
     */
    static audioFile: AVFoundation.AVMetadataKeySpace
}