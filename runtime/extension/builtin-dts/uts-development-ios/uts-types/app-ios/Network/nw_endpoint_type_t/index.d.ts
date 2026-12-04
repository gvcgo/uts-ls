import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * The type of a network endpoint, such as a host or a service.
 */
export class nw_endpoint_type_t{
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