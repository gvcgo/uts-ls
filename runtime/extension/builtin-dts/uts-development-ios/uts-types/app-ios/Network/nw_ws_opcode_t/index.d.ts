import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Types of messages that you send and receive on a WebSocket connection.
 */
export class nw_ws_opcode_t{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.Int32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int32);
    rawValue: Swift.Int32
}