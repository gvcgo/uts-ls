import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDlRFIDProgrammingEventMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static unknown: Matter.MTRDoorLockDlRFIDProgrammingEventMask
    static rfidCodeAdded: Matter.MTRDoorLockDlRFIDProgrammingEventMask
    static rfidCodeCleared: Matter.MTRDoorLockDlRFIDProgrammingEventMask
}