import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Types of local addresses that can be selected, such as temporary or stable.
 */
export class nw_ip_local_address_preference_t{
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