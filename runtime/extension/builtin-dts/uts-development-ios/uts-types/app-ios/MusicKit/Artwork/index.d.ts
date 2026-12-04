import * as MusicKit from 'MusicKit';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * An object that represents artwork for a music item.
 */
export class Artwork{
    /**
     * The maximum width available for the image.
     */
    maximumWidth: Swift.Int
    /**
     * The maximum height available for the image.
     */
    maximumHeight: Swift.Int
    /**
     * A textual description for the image.
     */
    alternateText: Swift.String
    /**
     * The average background color of the image.
     */
    backgroundColor: CoreGraphics.CGColor
    /**
     * The primary text color to use when displaying the background color.
     */
    primaryTextColor: CoreGraphics.CGColor
    /**
     * The secondary text color to use when displaying the background color.
     */
    secondaryTextColor: CoreGraphics.CGColor
    /**
     * The tertiary text color to use when displaying the background color.
     */
    tertiaryTextColor: CoreGraphics.CGColor
    /**
     * The final posttertiary text color to use when displaying
 
the background color.
     */
    quaternaryTextColor: CoreGraphics.CGColor
    /**
     * Returns a URL to request the image asset for a specified
 
width and height.
     * @paramLabel width
     * @paramLabel height
     */
    url(width: Swift.Int, height: Swift.Int): Foundation.URL;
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