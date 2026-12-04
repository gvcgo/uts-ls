import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVContentKeyRequest{
    /**
     * The reason for asking the client to retry a content key request.
     */
    export class RetryReason{
        /**
         * Creates a retry reason with a string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key response that wasn’t set soon enough.
         */
        static timedOut: AVFoundation.AVContentKeyRequest.RetryReason
        /**
         * A key response with an expired lease that was set on the previous content key request.
         */
        static receivedResponseWithExpiredLease: AVFoundation.AVContentKeyRequest.RetryReason
        /**
         * An obsolete key response that was set on the previous content key request.
         */
        static receivedObsoleteContentKey: AVFoundation.AVContentKeyRequest.RetryReason
    }
}