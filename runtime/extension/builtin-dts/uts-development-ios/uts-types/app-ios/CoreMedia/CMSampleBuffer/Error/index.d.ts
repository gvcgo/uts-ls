import * as Foundation from 'Foundation';

export namespace CMSampleBuffer{
    /**
     * A structure that defines errors that occur during framework operations.
     */
    export class Error{
        /**
         * The system failed to allocate memory.
         */
        static allocationFailed: Foundation.NSError
        /**
         * You didn’t provide a valid value for a required parameter.
         */
        static requiredParameterMissing: Foundation.NSError
        /**
         * You attempted to set data on a sample buffer that already contains media data.
         */
        static alreadyHasDataBuffer: Foundation.NSError
        /**
         * The system can’t make the buffer’s data ready for use.
         */
        static bufferNotReady: Foundation.NSError
        /**
         * You specified a sample index that’s outside of the range of samples that the buffer contains.
         */
        static sampleIndexOutOfRange: Foundation.NSError
        /**
         * You requested sample sizes on a buffer that doesn’t provide that information.
         */
        static bufferHasNoSampleSizes: Foundation.NSError
        /**
         * You requested sample timing on a buffer that doesn’t contain that information.
         */
        static bufferHasNoSampleTimingInfo: Foundation.NSError
        /**
         * The output array isn’t large enough to hold the requested array.
         */
        static arrayTooSmall: Foundation.NSError
        /**
         * A timing or size value isn’t within the allowed range.
         */
        static invalidEntryCount: Foundation.NSError
        /**
         * A sample buffer doesn’t contain sample sizes.
         */
        static cannotSubdivide: Foundation.NSError
        /**
         * The sample buffer unexpectedly contains nonnumeric sample timing information.
         */
        static sampleTimingInfoInvalid: Foundation.NSError
        /**
         * The media type the format description defines isn’t value for the requested operation.
         */
        static invalidMediaTypeForOperation: Foundation.NSError
        /**
         * The sample buffer contains bad data.
         */
        static invalidSampleData: Foundation.NSError
        /**
         * The format of the media doesn’t match the sample buffer’s format description.
         */
        static invalidMediaFormat: Foundation.NSError
        /**
         * A sample buffer invalidated its data.
         */
        static invalidated: Foundation.NSError
        /**
         * A sample buffer failed to load its data.
         */
        static dataFailed: Foundation.NSError
        /**
         * A sample buffer canceled its data loading operation.
         */
        static dataCanceled: Foundation.NSError
    }
}