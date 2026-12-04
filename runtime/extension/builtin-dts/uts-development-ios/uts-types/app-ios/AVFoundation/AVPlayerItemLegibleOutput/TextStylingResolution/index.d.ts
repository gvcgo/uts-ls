import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayerItemLegibleOutput{
    /**
     * A text styling resolution.
     */
    export class TextStylingResolution{
        /**
         * Creates a text styling resolution structure with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The text styling information is the same level of information that AVFoundation uses within a player layer.
         */
        static default: AVFoundation.AVPlayerItemLegibleOutput.TextStylingResolution
        /**
         * The level of resolution excludes styling provided by the user-level Media Accessibility settings.
         */
        static sourceAndRulesOnly: AVFoundation.AVPlayerItemLegibleOutput.TextStylingResolution
    }
}