import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that encapsulates information about a resource request from a resource loader object.
 */
export class AVAssetResourceLoadingRequest extends ObjectiveC.NSObject{
    /**
     * The URL request object for the resource. 
     */
    request: Foundation.URLRequest
    /**
     * A Boolean value that indicates whether loading of the resource has finished.
     */
    isFinished: Swift.Bool
    /**
     * A Boolean value that indicates whether the request has been cancelled.
     */
    isCancelled: Swift.Bool
    /**
     * The information for a requested resource.
     */
    contentInformationRequest: AVFoundation.AVAssetResourceLoadingContentInformationRequest
    /**
     * The range of requested resource data.
     */
    dataRequest: AVFoundation.AVAssetResourceLoadingDataRequest
    /**
     * The URL response for the loading request.
     */
    response: Foundation.URLResponse
    /**
     * An URL request instance if the loading request was redirected.
     */
    redirect: Foundation.URLRequest
    /**
     * The asset resource requestor that made the request.
     */
    requestor: AVFoundation.AVAssetResourceLoadingRequestor
    /**
     * Causes the receiver to handle the failure to load a resource for which a resource loader’s delegate took responsibility.
     */
    finishLoading(): void;
    /**
     * Causes the receiver to handle the failure to load a resource for which a resource loader’s delegate took responsibility.
     * @paramLabel with
     */
    finishLoading(_with: Error): void;
    /**
     * Obtains key request data for a specific combination of application and content.
     * @paramLabel forApp
     * @paramLabel contentIdentifier
     * @paramLabel options
     */
    streamingContentKeyRequestData(forApp: Foundation.Data, contentIdentifier: Foundation.Data, options: ): Foundation.Data;
    /**
     * Obtains a persistable content key from a context.
     * @paramLabel fromKeyVendorResponse
     * @paramLabel options
     */
    persistentContentKey(fromKeyVendorResponse: Foundation.Data, options: ): Foundation.Data;
}