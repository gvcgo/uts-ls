import * as ObjectiveC from 'ObjectiveC';
import * as LinkPresentation from 'LinkPresentation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that contains metadata about a URL.
 */
export class LPLinkMetadata extends ObjectiveC.NSObject{
    /**
     * The original URL of the metadata request.
     */
    originalURL: Foundation.URL
    /**
     * The URL that returns the metadata, taking server-side redirects into account.
     */
    url: Foundation.URL
    /**
     * A representative title for the URL.
     */
    title: Swift.String
    /**
     * An object that retrieves data corresponding to a representative icon for the URL.
     */
    iconProvider: Foundation.NSItemProvider
    /**
     * An object that retrieves data corresponding to a representative image for the URL.
     */
    imageProvider: Foundation.NSItemProvider
    /**
     * An object that retrieves data corresponding to a representative video for the URL.
     */
    videoProvider: Foundation.NSItemProvider
    /**
     * A remote URL corresponding to a representative video for the URL.
     */
    remoteVideoURL: Foundation.URL
    constructor();
}