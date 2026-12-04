import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Types of network interfaces, based on their link layer media types.
 */
export class nw_interface_type_t{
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