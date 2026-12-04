import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlRFIDOperationEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlRFIDOperationEventMask
    static lock: Matter.MTRDoorLockDlRFIDOperationEventMask
    static unlock: Matter.MTRDoorLockDlRFIDOperationEventMask
    static lockInvalidRFID: Matter.MTRDoorLockDlRFIDOperationEventMask
    static lockInvalidSchedule: Matter.MTRDoorLockDlRFIDOperationEventMask
    static unlockInvalidRFID: Matter.MTRDoorLockDlRFIDOperationEventMask
    static unlockInvalidSchedule: Matter.MTRDoorLockDlRFIDOperationEventMask
}