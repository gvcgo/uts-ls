import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Flag values for Explicit Congestion Notifications in IP packets.
 */
export class nw_ip_ecn_flag_t{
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