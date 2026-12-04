import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object for requesting data from a resource that an asset resource-loading request references.
 */
export class AVAssetResourceLoadingDataRequest extends ObjectiveC.NSObject{
    /**
     * The position within the resource of the first byte requested.
     */
    requestedOffset: Swift.Int64
    /**
     * The length, in bytes, of the data requested.
     */
    requestedLength: Swift.Int
    /**
     * A Boolean value that indicates the entire remaining length of the resource from the offest to the end of the resource is being requested.
     */
    requestsAllDataToEndOfResource: Swift.Bool
    /**
     * The position within the resource of the next byte.
     */
    currentOffset: Swift.Int64
    /**
     * Provides data to the loading request.
     * @paramLabel with
     */
    respond(_with: Foundation.Data): void;
}