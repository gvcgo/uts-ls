import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Options for configuring how expired DNS answers should be used.
 */
export class nw_parameters_expired_dns_behavior_t{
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