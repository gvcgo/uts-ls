export * from "./Options"
export * from "./ErrorCode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A network service that broadcasts its availability using multicast DNS.
 */
export class NetService extends ObjectiveC.NSObject{
    /**
     * Initializes the receiver for publishing a network service of type 
 at the socket location specified by 
, 
, and 
.
     * @paramLabel domain
     * @paramLabel type
     * @paramLabel name
     * @paramLabel port
     */
    constructor(domain: Swift.String, type: Swift.String, name: Swift.String, port: Swift.Int32);
    /**
     * Initializes the receiver for publishing a network service of type 
 at the socket location specified by 
, 
, and 
.
     * @paramLabel domain
     * @paramLabel type
     * @paramLabel name
     */
    constructor(domain: Swift.String, type: Swift.String, name: Swift.String);
    /**
     * Adds the service to the specified run loop.
     * @paramLabel in
     * @paramLabel forMode
     */
    schedule(_in: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the service from the given run loop for a given mode.
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * The delegate for the receiver.
     */
    delegate: Foundation.NetServiceDelegate
    /**
     * Specifies whether to also publish, resolve, or monitor this service over peer-to-peer Bluetooth and Wi-Fi, if available. 
 by default.
     */
    includesPeerToPeer: Swift.Bool
    /**
     * A string containing the name of this service.
     */
    name: Swift.String
    /**
     * The type of the published service.
     */
    type: Swift.String
    /**
     * A string containing the domain for this service.
     */
    domain: Swift.String
    /**
     * A string containing the DNS hostname for this service.
     */
    hostName: Swift.String
    /**
     * A read-only array containing 
 objects, each of which contains a socket address for the service.
     */
    addresses: Foundation.Data[]
    /**
     * The port on which the service is listening for connections.
     */
    port: Swift.Int
    /**
     * Attempts to advertise the receiver on the network, with the given options.
     */
    publish(): void;
    /**
     * Attempts to advertise the receiver on the network, with the given options.
     * @paramLabel options
     */
    publish(options: Foundation.NetService.Options): void;
    /**
     * Halts a currently running attempt to publish or resolve a service.
     */
    stop(): void;
    /**
     * Returns a dictionary representing a TXT record given as an 
 object.
     * @paramLabel fromTXTRecord
     */
    static dictionary(fromTXTRecord: Foundation.Data): ;
    /**
     * Returns an 
 object representing a TXT record formed from a given dictionary.
     * @paramLabel fromTXTRecord
     */
    static data(fromTXTRecord: ): Foundation.Data;
    /**
     * Starts a resolve process of a finite duration for the service.
     * @paramLabel withTimeout
     */
    resolve(withTimeout: Swift.Double): void;
    /**
     * Creates a pair of input and output streams for the receiver and returns a Boolean value that indicates whether they were retrieved successfully.
     * @paramLabel _
     * @paramLabel outputStream
     */
    getInputStream(param1: Swift.UnsafeMutablePointer, outputStream: Swift.UnsafeMutablePointer): Swift.Bool;
    /**
     * Sets the TXT record for the receiver, and returns a Boolean value that indicates whether the operation was successful.
     * @paramLabel _
     */
    setTXTRecord(param1: Foundation.Data): Swift.Bool;
    /**
     * Returns the TXT record for the receiver.
     */
    txtRecordData(): Foundation.Data;
    /**
     * Starts the monitoring of TXT-record updates for the receiver.
     */
    startMonitoring(): void;
    /**
     * Stops the monitoring of TXT-record updates for the receiver.
     */
    stopMonitoring(): void;
    /**
     * Initializes the receiver for publishing a network service of type 
 at the socket location specified by 
, 
, and 
.
     */
    constructor();
    /**
     * This key identifies the error that occurred during the most recent operation. 
     */
    static errorCode: Swift.String
    /**
     * This key identifies the originator of the error, which is either the 
 object or the mach network layer. For most errors, you should not need the value provided by this key.
     */
    static errorDomain: Swift.String
}