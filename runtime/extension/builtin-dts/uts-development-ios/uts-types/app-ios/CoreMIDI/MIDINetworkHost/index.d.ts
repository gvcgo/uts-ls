import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * An object that represents the host’s network address.
 */
export class MIDINetworkHost extends ObjectiveC.NSObject{
    /**
     * Creates a host with the specified name, net service name, and domain.
     * @paramLabel name
     * @paramLabel address
     * @paramLabel port
     */
    constructor(name: Swift.String, address: Swift.String, port: Swift.Int);
    /**
     * Creates a host with the specified name, net service name, and domain.
     * @paramLabel name
     * @paramLabel netService
     */
    constructor(name: Swift.String, netService: Foundation.NetService);
    /**
     * Creates a host with the specified name, net service name, and domain.
     * @paramLabel name
     * @paramLabel netServiceName
     * @paramLabel netServiceDomain
     */
    constructor(name: Swift.String, netServiceName: Swift.String, netServiceDomain: Swift.String);
    /**
     * Compares this host instance with another to see if they share the same address value.
     * @paramLabel as
     */
    hasSameAddress(as: CoreMIDI.MIDINetworkHost): Swift.Bool;
    /**
     * The host name.
     */
    name: Swift.String
    /**
     * The host address.
     */
    address: Swift.String
    /**
     * The host port.
     */
    port: Swift.Int
    /**
     * The net service name.
     */
    netServiceName: Swift.String
    /**
     * The net service domain.
     */
    netServiceDomain: Swift.String
    /**
     * Creates a host with the specified name, net service name, and domain.
     */
    constructor();
}