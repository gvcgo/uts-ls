import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDoorLockFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static pinCredentials: Matter.MTRDoorLockFeature
    static rfidCredentials: Matter.MTRDoorLockFeature
    static fingerCredentials: Matter.MTRDoorLockFeature
    static logging: Matter.MTRDoorLockFeature
    static weekDaySchedules: Matter.MTRDoorLockFeature
    static doorPositionSensor: Matter.MTRDoorLockFeature
    static faceCredentials: Matter.MTRDoorLockFeature
    static credentialsOTA: Matter.MTRDoorLockFeature
    static usersManagement: Matter.MTRDoorLockFeature
    static notifications: Matter.MTRDoorLockFeature
    static yearDaySchedules: Matter.MTRDoorLockFeature
    static holidaySchedules: Matter.MTRDoorLockFeature
}