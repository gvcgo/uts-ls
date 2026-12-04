import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as LinkPresentation from 'LinkPresentation';
import * as Foundation from 'Foundation';

/**
 * An object that retrieves metadata for a URL.
 */
export class LPMetadataProvider extends ObjectiveC.NSObject{
    /**
     * Fetches metadata for the given URL.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    startFetchingMetadata(_for: Foundation.URL, completionHandler: (param0: [LinkPresentation.LPLinkMetadata, Error])=> void): void;
    /**
     * Fetches metadata for the given URL.
     * @paramLabel for
     */
    startFetchingMetadata(_for: Foundation.URL): LinkPresentation.LPLinkMetadata;
    /**
     * Fetches metadata for the given URL.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    startFetchingMetadata(_for: Foundation.URLRequest, completionHandler: (param0: [LinkPresentation.LPLinkMetadata, Error])=> void): void;
    /**
     * Fetches metadata for the given URL.
     * @paramLabel for
     */
    startFetchingMetadata(_for: Foundation.URLRequest): LinkPresentation.LPLinkMetadata;
    /**
     * Cancels a metadata request.
     */
    cancel(): void;
    /**
     * A Boolean value indicating whether to download subresources specified by the metadata.
     */
    shouldFetchSubresources: Swift.Bool
    /**
     * The time interval after which the request automatically fails if it hasn’t already completed.
     */
    timeout: Swift.Double
    constructor();
}