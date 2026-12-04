import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetImageGenerator{
    /**
     * Constants that define aperture modes to use when generating images.
     */
    export class ApertureMode{
        /**
         * Creates an aperture mode with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A mode that applies both pixel aspect ratio and clean aperture.
         */
        static cleanAperture: AVFoundation.AVAssetImageGenerator.ApertureMode
        /**
         * A mode that applies only pixel aspect ratio.
         */
        static productionAperture: AVFoundation.AVAssetImageGenerator.ApertureMode
        /**
         * A mode that applies neither pixel aspect ratio nor clean aperture.
         */
        static encodedPixels: AVFoundation.AVAssetImageGenerator.ApertureMode
    }
}