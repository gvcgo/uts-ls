import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetVariant{
    /**
     * An object that defines the video attributes for an asset variant.
     */
    export class VideoAttributes extends ObjectiveC.NSObject{
        /**
         * The video range of the variant.
         */
        videoRange: AVFoundation.AVVideoRange
        /**
         * The presentation size of the variant’s renditions.
         */
        presentationSize: CoreFoundation.CGSize
        /**
         * The nominal frame rate of the variant’s renditions.
         */
        nominalFrameRate: Swift.Double
        /**
         * The video sample codec types present in the variant’s renditions.
         */
        codecTypes: Swift.UInt32[]
    }
}