import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockDayOfWeek{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static sunday: Matter.MTRDoorLockDayOfWeek
    static monday: Matter.MTRDoorLockDayOfWeek
    static tuesday: Matter.MTRDoorLockDayOfWeek
    static wednesday: Matter.MTRDoorLockDayOfWeek
    static thursday: Matter.MTRDoorLockDayOfWeek
    static friday: Matter.MTRDoorLockDayOfWeek
    static saturday: Matter.MTRDoorLockDayOfWeek
}