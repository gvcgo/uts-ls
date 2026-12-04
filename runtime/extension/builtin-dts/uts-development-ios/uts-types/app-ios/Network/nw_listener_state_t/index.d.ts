import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * States indicating whether a listener is able to accept incoming connections.
 */
export class nw_listener_state_t{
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