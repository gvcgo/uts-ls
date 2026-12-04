import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlRemoteOperationEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlRemoteOperationEventMask
    static lock: Matter.MTRDoorLockDlRemoteOperationEventMask
    static unlock: Matter.MTRDoorLockDlRemoteOperationEventMask
    static lockInvalidCode: Matter.MTRDoorLockDlRemoteOperationEventMask
    static lockInvalidSchedule: Matter.MTRDoorLockDlRemoteOperationEventMask
    static unlockInvalidCode: Matter.MTRDoorLockDlRemoteOperationEventMask
    static unlockInvalidSchedule: Matter.MTRDoorLockDlRemoteOperationEventMask
}