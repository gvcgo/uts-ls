import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * States that indicate whether you can use a connection group to send and receive messages. 
 */
export class nw_connection_group_state_t{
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