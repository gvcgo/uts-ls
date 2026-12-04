import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayer{
    /**
     * A bitfield type that specifies an HDR mode.
     */
    export class HDRMode{
        /**
         * Creates an HDR mode with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * The Hybrid Log-Gamma HDR mode is available.
         */
        static hlg: AVFoundation.AVPlayer.HDRMode
        /**
         * The HDR10 HDR mode is available.
         */
        static hdr10: AVFoundation.AVPlayer.HDRMode
        /**
         * The Dolby Vision HDR mode is available.
         */
        static dolbyVision: AVFoundation.AVPlayer.HDRMode
    }
}