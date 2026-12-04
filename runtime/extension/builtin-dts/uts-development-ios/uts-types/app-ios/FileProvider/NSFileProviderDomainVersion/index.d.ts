import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * An opaque object that identifies a specific version of a domain.
 */
export class NSFileProviderDomainVersion extends ObjectiveC.NSObject{
    /**
     * Creates a new version that supersedes the current version.
     */
    next(): FileProvider.NSFileProviderDomainVersion;
    constructor();
}