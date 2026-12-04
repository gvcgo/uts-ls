import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    /**
     * A type that describes format description media.
     */
    export class MediaType{
        rawValue: Swift.UInt32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static video: CoreMedia.CMFormatDescription.MediaType
        static audio: CoreMedia.CMFormatDescription.MediaType
        static muxed: CoreMedia.CMFormatDescription.MediaType
        static text: CoreMedia.CMFormatDescription.MediaType
        static closedCaption: CoreMedia.CMFormatDescription.MediaType
        static subtitle: CoreMedia.CMFormatDescription.MediaType
        static timeCode: CoreMedia.CMFormatDescription.MediaType
        static metadata: CoreMedia.CMFormatDescription.MediaType
    }
}