import * as FileProvider from 'FileProvider';

/**
 * An object that contains global state data about the domain.
 */
export interface NSFileProviderDomainState<NSFileProviderDomainState> extends NSObjectProtocol{
    /**
     * An opaque object that uniquely identifies the domain’s version.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
    /**
     * Global state information about the current domain version.
     */
    userInfo: 
}