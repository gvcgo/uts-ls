import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * Status values indicating whether a path can be used by connections.
 */
export class nw_path_status_t{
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