import * as Swift from 'Swift';
import * as QuickLookThumbnailing from 'QuickLookThumbnailing';

export namespace QLThumbnailGenerator{
    export namespace Request{
        /**
         * The various types of thumbnails that you can request.
         */
        export class RepresentationTypes{
            /**
             * Creates a new thumbnail type object for a given value.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.UInt);
            rawValue: Swift.UInt
            /**
             * A file icon representation of a file.
             */
            static icon: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes
            /**
             * A faster to generate version of the thumbnail that may sacrifice quality for speed.
             */
            static lowQualityThumbnail: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes
            /**
             * A thumbnail representation of a file.
             */
            static thumbnail: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes
            /**
             * The thumbnail type to generate all possible thumbnail representations.
             */
            static all: QuickLookThumbnailing.QLThumbnailGenerator.Request.RepresentationTypes
        }
    }
}