import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MusicKit from 'MusicKit';

/**
 * An object that represents a preview for resources.
 */
export class PreviewAsset{
    /**
     * The preview artwork for the associated preview music video.
     */
    artwork: MusicKit.Artwork
    /**
     * The preview URL for the content.
     */
    url: Foundation.URL
    /**
     * The HLS preview URL for the content.
     */
    hlsURL: Foundation.URL
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}