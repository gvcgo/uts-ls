import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * An object for reading and writing data to and from a UDP conversation being proxied by the provider.
 */
export class NEAppProxyUDPFlow extends NetworkExtension.NEAppProxyFlow{
    /**
     * Read datagrams from the flow.
     * @paramLabel completionHandler
     */
    readDatagrams(completionHandler: (param0: [Foundation.Data[], NetworkExtension.NWEndpoint[], Error])=> void): void;
    /**
     * Write datagrams to the flow.
     * @paramLabel _
     * @paramLabel sentBy
     * @paramLabel completionHandler
     */
    writeDatagrams(param1: Foundation.Data[], sentBy: NetworkExtension.NWEndpoint[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Write datagrams to the flow.
     * @paramLabel _
     * @paramLabel sentBy
     */
    writeDatagrams(param1: Foundation.Data[], sentBy: NetworkExtension.NWEndpoint[]): void;
    /**
     * An 
 object containing information about the local endpoint of the flow.
     */
    localEndpoint: NetworkExtension.NWEndpoint
    constructor();
}