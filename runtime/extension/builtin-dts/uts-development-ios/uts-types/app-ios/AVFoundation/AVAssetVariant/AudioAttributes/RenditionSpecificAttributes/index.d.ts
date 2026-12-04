import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetVariant{
    export namespace AudioAttributes{
        /**
         * An object that represents attributes specific to a particular rendition.
         */
        export class RenditionSpecificAttributes extends ObjectiveC.NSObject{
            constructor();
            /**
             * The count of audio channels in the rendition.
             */
            channelCount: Swift.Int
        }
    }
}