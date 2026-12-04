import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * IP versions to require on connections and listeners.
 */
export class nw_ip_version_t{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}