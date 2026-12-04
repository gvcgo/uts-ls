import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A query for retrieving essential information about a resource that an asset resource-loading request references.
 */
export class AVAssetResourceLoadingContentInformationRequest extends ObjectiveC.NSObject{
    /**
     * The UTI that specifies the type of data contained by the requested resource.
     */
    contentType: Swift.String
    /**
     * The types of data that are accepted as a valid response for the requested resource.
     */
    allowedContentTypes: Swift.String[]
    /**
     * The length, in bytes, of the requested resource.
     */
    contentLength: Swift.Int64
    /**
     * A Boolean value that indicates whether random access to arbitrary ranges of bytes of the resource is supported.
     */
    isByteRangeAccessSupported: Swift.Bool
    /**
     * The date at which a new resource loading request will be issued for resources that expire, if the media system still requires it.
     */
    renewalDate: Foundation.Date
    /**
     * A Boolean value that indicates whether asset data loading can expect data immediately.
     */
    isEntireLengthAvailableOnDemand: Swift.Bool
}