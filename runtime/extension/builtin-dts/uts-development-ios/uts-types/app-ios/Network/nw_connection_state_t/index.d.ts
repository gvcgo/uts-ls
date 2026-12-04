import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * States indicating whether a connection can be used to send and receive data.
 */
export class nw_connection_state_t{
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