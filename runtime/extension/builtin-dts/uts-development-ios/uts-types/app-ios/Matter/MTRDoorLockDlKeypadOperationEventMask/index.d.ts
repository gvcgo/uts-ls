import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlKeypadOperationEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlKeypadOperationEventMask
    static lock: Matter.MTRDoorLockDlKeypadOperationEventMask
    static unlock: Matter.MTRDoorLockDlKeypadOperationEventMask
    static lockInvalidPIN: Matter.MTRDoorLockDlKeypadOperationEventMask
    static lockInvalidSchedule: Matter.MTRDoorLockDlKeypadOperationEventMask
    static unlockInvalidCode: Matter.MTRDoorLockDlKeypadOperationEventMask
    static unlockInvalidSchedule: Matter.MTRDoorLockDlKeypadOperationEventMask
    static nonAccessUserOpEvent: Matter.MTRDoorLockDlKeypadOperationEventMask
}