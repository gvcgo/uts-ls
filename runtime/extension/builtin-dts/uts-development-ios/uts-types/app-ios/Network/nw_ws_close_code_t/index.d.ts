import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Types of codes used upon closing a WebSocket connection.
 */
export class nw_ws_close_code_t{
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