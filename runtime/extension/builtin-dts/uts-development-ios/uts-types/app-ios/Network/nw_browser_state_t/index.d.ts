import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * States indicating whether a browser is able to discover services.
 */
export class nw_browser_state_t{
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