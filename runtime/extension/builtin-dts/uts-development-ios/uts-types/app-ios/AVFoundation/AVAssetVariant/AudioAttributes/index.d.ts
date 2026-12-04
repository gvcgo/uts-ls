export * from "./RenditionSpecificAttributes"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetVariant{
    /**
     * An object that defines the audio attributes for an asset variant.
     */
    export class AudioAttributes extends ObjectiveC.NSObject{
        /**
         * Returns specific attributes for the media option.
         * @paramLabel for
         */
        renditionSpecificAttributes(_for: AVFoundation.AVMediaSelectionOption): AVFoundation.AVAssetVariant.AudioAttributes.RenditionSpecificAttributes;
        /**
         * The audio formats of the renditions present in the variant.
         */
        formatIDs: Swift.UInt32[]
    }
}