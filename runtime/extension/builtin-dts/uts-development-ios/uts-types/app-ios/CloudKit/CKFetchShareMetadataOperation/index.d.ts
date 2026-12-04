import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * An operation that fetches metadata for one or more shares.
 */
export class CKFetchShareMetadataOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for fetching the metadata for the specified shares.
     */
    constructor();
    /**
     * Creates an operation for fetching the metadata for the specified shares.
     * @paramLabel shareURLs
     */
    constructor(shareURLs: Foundation.URL[]);
    /**
     * The URLs of the shares to fetch.
     */
    shareURLs: Foundation.URL[]
    /**
     * A Boolean value that indicates whether to retrieve the root record.
     */
    shouldFetchRootRecord: Swift.Bool
    /**
     * The closure to execute as the operation fetches individual shares.
     */
    perShareMetadataBlock: (param0: [Foundation.URL, CloudKit.CKShare.Metadata, Error])=> void
    /**
     * The closure to execute when the operation finishes.
     */
    fetchShareMetadataCompletionBlock: (param0: (Error))=> void
    /**
     * The fields to return when fetching the root record.
     */
    rootRecordDesiredKeys: Swift.String[]
    perShareMetadataResultBlock: (param0: [Foundation.URL, Swift.Result<CloudKit.CKShare.Metadata, Error>])=> void
    fetchShareMetadataResultBlock: (param0: (Swift.Result<void, Error>))=> void
}