export * from "./RadioType"
export * from "./InterfaceType"

import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An interface that a network connection uses to send and receive data.
 */
export class NWInterface{
    /**
     * The description of the network interface.
     */
    debugDescription: Swift.String
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The type of the interface, such as Wi-Fi or loopback.
     */
    type: Network.NWInterface.InterfaceType
    /**
     * The name of the interface.
     */
    name: Swift.String
    /**
     * The system interface index associated with the interface.
     */
    index: Swift.Int
    hashValue: Swift.Int
}