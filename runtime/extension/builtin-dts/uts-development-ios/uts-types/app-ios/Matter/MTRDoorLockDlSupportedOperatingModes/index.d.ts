import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlSupportedOperatingModes{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static normal: Matter.MTRDoorLockDlSupportedOperatingModes
    static vacation: Matter.MTRDoorLockDlSupportedOperatingModes
    static privacy: Matter.MTRDoorLockDlSupportedOperatingModes
    static noRemoteLockUnlock: Matter.MTRDoorLockDlSupportedOperatingModes
    static passage: Matter.MTRDoorLockDlSupportedOperatingModes
}