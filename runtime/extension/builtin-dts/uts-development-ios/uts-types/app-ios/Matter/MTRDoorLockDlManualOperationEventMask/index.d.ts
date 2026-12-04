import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlManualOperationEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlManualOperationEventMask
    static thumbturnLock: Matter.MTRDoorLockDlManualOperationEventMask
    static thumbturnUnlock: Matter.MTRDoorLockDlManualOperationEventMask
    static oneTouchLock: Matter.MTRDoorLockDlManualOperationEventMask
    static keyLock: Matter.MTRDoorLockDlManualOperationEventMask
    static keyUnlock: Matter.MTRDoorLockDlManualOperationEventMask
    static autoLock: Matter.MTRDoorLockDlManualOperationEventMask
    static scheduleLock: Matter.MTRDoorLockDlManualOperationEventMask
    static scheduleUnlock: Matter.MTRDoorLockDlManualOperationEventMask
    static manualLock: Matter.MTRDoorLockDlManualOperationEventMask
    static manualUnlock: Matter.MTRDoorLockDlManualOperationEventMask
}