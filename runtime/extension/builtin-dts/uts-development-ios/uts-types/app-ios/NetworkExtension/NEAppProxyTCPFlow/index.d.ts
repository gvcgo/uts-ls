import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * An object for reading and writing data to and from a TCP connection being proxied by the provider.
 */
export class NEAppProxyTCPFlow extends NetworkExtension.NEAppProxyFlow{
    /**
     * Read data from the flow.
     * @paramLabel completionHandler
     */
    readData(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Write data to the flow.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    write(param1: Foundation.Data, withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Write data to the flow.
     * @paramLabel _
     */
    write(param1: Foundation.Data): void;
    /**
     * An 
 object containing information about the intended remote endpoint of the flow.
     */
    remoteEndpoint: NetworkExtension.NWEndpoint
    constructor();
}