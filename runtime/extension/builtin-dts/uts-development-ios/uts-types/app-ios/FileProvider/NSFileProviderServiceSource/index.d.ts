import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * A service that provides a custom communication channel between the host app and the File Provider extension.
 */
export interface NSFileProviderServiceSource<NSFileProviderServiceSource>{
    /**
     * A name that uniquely identifies the service (reverse domain name notation is recommended).
     */
    serviceName: Foundation.NSFileProviderServiceName
    /**
     * Returns an endpoint object that lets the host app communicate with the File Provider extension.
     */
    makeListenerEndpoint<NSFileProviderServiceSource>(): Foundation.NSXPCListenerEndpoint;
    isRestricted: Swift.Bool
}