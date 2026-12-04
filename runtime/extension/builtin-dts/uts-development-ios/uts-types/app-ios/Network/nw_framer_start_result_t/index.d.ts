import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Results that you send to indicate the disposition of your protocol after the start handler is invoked.
 */
export class nw_framer_start_result_t{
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