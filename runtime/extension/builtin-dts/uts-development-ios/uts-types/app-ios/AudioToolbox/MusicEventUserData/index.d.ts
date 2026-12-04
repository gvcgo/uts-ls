import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a user-defined event.
 */
export class MusicEventUserData{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel data
     */
    constructor(length: Swift.UInt32, data: (Swift.UInt8));
}