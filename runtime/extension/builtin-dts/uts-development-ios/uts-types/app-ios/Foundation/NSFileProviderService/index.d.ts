import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A service that provides a custom communication channel between your app and a File Provider extension.
 */
export class NSFileProviderService extends ObjectiveC.NSObject{
    /**
     * Asynchronously returns the service’s connection object.
     * @paramLabel completionHandler
     */
    getFileProviderConnection(completionHandler: (param0: [Foundation.NSXPCConnection, Error])=> void): void;
    fileProviderConnection(): Foundation.NSXPCConnection;
    /**
     * The File Provider service’s name.
     */
    name: Foundation.NSFileProviderServiceName
    constructor();
}