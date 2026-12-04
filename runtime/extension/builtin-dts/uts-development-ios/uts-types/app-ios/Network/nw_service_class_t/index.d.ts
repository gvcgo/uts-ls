import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Levels of service quality that can be used with a connection.
 */
export class nw_service_class_t{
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