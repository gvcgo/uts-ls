import * as ObjectiveC from 'ObjectiveC';
import * as FileProvider from 'FileProvider';
import * as Swift from 'Swift';

/**
 * An object that provides information about the application requesting data from the File Provider extension.
 */
export class NSFileProviderRequest extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the request came from a system process.
     */
    isSystemRequest: Swift.Bool
    /**
     * A Boolean value that indicates whether the request came from Finder or related system file browsers.
     */
    isFileViewerRequest: Swift.Bool
    /**
     * The version of the domain for the request.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
    constructor();
}