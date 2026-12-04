import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Status values that are sent with a WebSocket server response.
 */
export class nw_ws_response_status_t{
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