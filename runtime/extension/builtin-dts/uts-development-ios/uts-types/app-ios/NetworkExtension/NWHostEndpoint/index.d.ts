import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A network endpoint specified by DNS name (or IP address) and port.
 */
export class NWHostEndpoint extends NetworkExtension.NWEndpoint{
    /**
     * Create a host endpoint with a hostname and port.
     * @paramLabel hostname
     * @paramLabel port
     */
    constructor(hostname: Swift.String, port: Swift.String);
    /**
     * The endpoint's hostname.
     */
    hostname: Swift.String
    /**
     * The endpoint's port, represented as a string.
     */
    port: Swift.String
    /**
     * Create a host endpoint with a hostname and port.
     */
    constructor();
}