import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines metadata formats.
 */
export class AVMetadataFormat{
    /**
     * Creates a metadata format with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The QuickTime user data metadata format.
     */
    static quickTimeUserData: AVFoundation.AVMetadataFormat
    /**
     * The ISO user data metadata format.
     */
    static isoUserData: AVFoundation.AVMetadataFormat
    /**
     * The QuickTime metadata format.
     */
    static quickTimeMetadata: AVFoundation.AVMetadataFormat
    /**
     * The iTunes metadata format.
     */
    static iTunesMetadata: AVFoundation.AVMetadataFormat
    /**
     * The ID3 metadata format.
     */
    static id3Metadata: AVFoundation.AVMetadataFormat
    /**
     * The HLS metadata format.
     */
    static hlsMetadata: AVFoundation.AVMetadataFormat
    /**
     * An unknown metadata format.
     */
    static unknown: AVFoundation.AVMetadataFormat
}