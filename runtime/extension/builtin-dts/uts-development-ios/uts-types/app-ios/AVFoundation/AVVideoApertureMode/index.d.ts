import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A value that describes how a video is scaled or cropped.
 */
export class AVVideoApertureMode{
    /**
     * Creates a video aperture mode with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The pixel aspect ratio and clean aperture will be applied.
     */
    static cleanAperture: AVFoundation.AVVideoApertureMode
    /**
     * The pixel aspect ratio will be applied.
     */
    static productionAperture: AVFoundation.AVVideoApertureMode
    /**
     * The encoded dimensions of the image description are displayed.
     */
    static encodedPixels: AVFoundation.AVVideoApertureMode
}