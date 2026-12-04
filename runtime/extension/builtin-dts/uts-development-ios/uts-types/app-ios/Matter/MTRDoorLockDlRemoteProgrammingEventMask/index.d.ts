import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlRemoteProgrammingEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static programmingPINChanged: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static pinAdded: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static pinCleared: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static pinChanged: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static rfidCodeAdded: Matter.MTRDoorLockDlRemoteProgrammingEventMask
    static rfidCodeCleared: Matter.MTRDoorLockDlRemoteProgrammingEventMask
}