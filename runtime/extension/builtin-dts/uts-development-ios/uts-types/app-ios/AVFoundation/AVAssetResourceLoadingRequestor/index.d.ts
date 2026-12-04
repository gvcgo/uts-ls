import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object that contains information about the originator of a resource-loading request.
 */
export class AVAssetResourceLoadingRequestor extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the requestor provides expired session reports.
     */
    providesExpiredSessionReports: Swift.Bool
}