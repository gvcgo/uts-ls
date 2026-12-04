import * as Swift from 'Swift';

export namespace CMSampleBuffer{
    /**
     * A structure that defines an array of sample attachments.
     */
    export class SampleAttachmentsArray{
        /**
         * Returns an index that is the specified distance from the given index, unless that distance is beyond a given limiting index.
         * @paramLabel after
         */
        index(after: Swift.Int): Swift.Int;
        startIndex: Swift.Int
        endIndex: Swift.Int
    }
}