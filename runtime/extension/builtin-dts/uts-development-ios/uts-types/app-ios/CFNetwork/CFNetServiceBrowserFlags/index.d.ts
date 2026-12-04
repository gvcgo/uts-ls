import * as Swift from 'Swift';
import * as CFNetwork from 'CFNetwork';

/**
 * Flags that the system passes to net service browser callbacks.
 */
export class CFNetServiceBrowserFlags{
    /**
     * Initializes a flag value with the specified bitfield.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A hint that the system will call the client’s callback function again soon.
     */
    static moreComing: CFNetwork.CFNetServiceBrowserFlags
    /**
     * Specifies whether the result pertains to a search for domains or services.
     */
    static isDomain: CFNetwork.CFNetServiceBrowserFlags
    /**
     * Specifies whether the resulting domain is the default registration or browse domain.
     */
    static isDefault: CFNetwork.CFNetServiceBrowserFlags
    /**
     * Specifies whether the client should remove the result instead of adding it.
     */
    static remove: CFNetwork.CFNetServiceBrowserFlags
}