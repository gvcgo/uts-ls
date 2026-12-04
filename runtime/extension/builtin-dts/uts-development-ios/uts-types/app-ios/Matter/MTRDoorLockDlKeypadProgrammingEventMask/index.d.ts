import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlKeypadProgrammingEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlKeypadProgrammingEventMask
    static programmingPINChanged: Matter.MTRDoorLockDlKeypadProgrammingEventMask
    static pinAdded: Matter.MTRDoorLockDlKeypadProgrammingEventMask
    static pinCleared: Matter.MTRDoorLockDlKeypadProgrammingEventMask
    static pinChanged: Matter.MTRDoorLockDlKeypadProgrammingEventMask
}