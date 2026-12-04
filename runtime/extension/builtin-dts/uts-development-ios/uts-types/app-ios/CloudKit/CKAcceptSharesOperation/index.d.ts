import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that confirms a user’s participation in a share.
 */
export class CKAcceptSharesOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for accepting the specified shares.
     */
    constructor();
    /**
     * Creates an operation for accepting the specified shares.
     * @paramLabel shareMetadatas
     */
    constructor(shareMetadatas: CloudKit.CKShare.Metadata[]);
    /**
     * The share metadatas to process.
     */
    shareMetadatas: CloudKit.CKShare.Metadata[]
    /**
     * The block to execute as CloudKit processes individual shares.
     */
    perShareCompletionBlock: (param0: [CloudKit.CKShare.Metadata, CloudKit.CKShare, Error])=> void
    /**
     * The closure to execute when the operation finishes.
     */
    acceptSharesCompletionBlock: (param0: (Error))=> void
    perShareResultBlock: (param0: [CloudKit.CKShare.Metadata, Swift.Result<CloudKit.CKShare, Error>])=> void
    acceptSharesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}