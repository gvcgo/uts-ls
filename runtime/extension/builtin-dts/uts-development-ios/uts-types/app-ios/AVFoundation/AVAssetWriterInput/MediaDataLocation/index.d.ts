import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetWriterInput{
    /**
     * A structure that indicates how to lay out and interleave media data.
     */
    export class MediaDataLocation{
        /**
         * Creates a location with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A value that indicates to interleave the input’s media data with other media data.
         */
        static interleavedWithMainMediaData: AVFoundation.AVAssetWriterInput.MediaDataLocation
        /**
         * A value that indicates to use noninterleaved data, and write it before interleaved data.
         */
        static beforeMainMediaDataNotInterleaved: AVFoundation.AVAssetWriterInput.MediaDataLocation
    }
}