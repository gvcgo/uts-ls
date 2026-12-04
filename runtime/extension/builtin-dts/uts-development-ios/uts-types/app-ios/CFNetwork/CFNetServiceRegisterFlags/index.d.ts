import * as Swift from 'Swift';
import * as CFNetwork from 'CFNetwork';

/**
 * Options to use when registering a service on the network.
 */
export class CFNetServiceRegisterFlags{
    /**
     * Initializes a flag value with the specified bitfield.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Causes registrations to fail if a name conflict occurs.
     */
    static noAutoRename: CFNetwork.CFNetServiceRegisterFlags
}