import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterDoorLock extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRBaseDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    lockDoor(_with: Matter.MTRDoorLockClusterLockDoorParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    lockDoor(_with: Matter.MTRDoorLockClusterLockDoorParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    unlockDoor(_with: Matter.MTRDoorLockClusterUnlockDoorParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    unlockDoor(_with: Matter.MTRDoorLockClusterUnlockDoorParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    unlockWithTimeout(_with: Matter.MTRDoorLockClusterUnlockWithTimeoutParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    unlockWithTimeout(_with: Matter.MTRDoorLockClusterUnlockWithTimeoutParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setWeekDayScheduleWith(param1: Matter.MTRDoorLockClusterSetWeekDayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     */
    setWeekDayScheduleWith(param1: Matter.MTRDoorLockClusterSetWeekDayScheduleParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    getWeekDaySchedule(_with: Matter.MTRDoorLockClusterGetWeekDayScheduleParams, completionHandler: (param0: [Matter.MTRDoorLockClusterGetWeekDayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    weekDaySchedule(_with: Matter.MTRDoorLockClusterGetWeekDayScheduleParams): Matter.MTRDoorLockClusterGetWeekDayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    clearWeekDaySchedule(_with: Matter.MTRDoorLockClusterClearWeekDayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    clearWeekDaySchedule(_with: Matter.MTRDoorLockClusterClearWeekDayScheduleParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setYearDayScheduleWith(param1: Matter.MTRDoorLockClusterSetYearDayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     */
    setYearDayScheduleWith(param1: Matter.MTRDoorLockClusterSetYearDayScheduleParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    getYearDaySchedule(_with: Matter.MTRDoorLockClusterGetYearDayScheduleParams, completionHandler: (param0: [Matter.MTRDoorLockClusterGetYearDayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    yearDaySchedule(_with: Matter.MTRDoorLockClusterGetYearDayScheduleParams): Matter.MTRDoorLockClusterGetYearDayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    clearYearDaySchedule(_with: Matter.MTRDoorLockClusterClearYearDayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    clearYearDaySchedule(_with: Matter.MTRDoorLockClusterClearYearDayScheduleParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setHolidayScheduleWith(param1: Matter.MTRDoorLockClusterSetHolidayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     */
    setHolidayScheduleWith(param1: Matter.MTRDoorLockClusterSetHolidayScheduleParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    getHolidaySchedule(_with: Matter.MTRDoorLockClusterGetHolidayScheduleParams, completionHandler: (param0: [Matter.MTRDoorLockClusterGetHolidayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    holidaySchedule(_with: Matter.MTRDoorLockClusterGetHolidayScheduleParams): Matter.MTRDoorLockClusterGetHolidayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    clearHolidaySchedule(_with: Matter.MTRDoorLockClusterClearHolidayScheduleParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    clearHolidaySchedule(_with: Matter.MTRDoorLockClusterClearHolidayScheduleParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setUserWith(param1: Matter.MTRDoorLockClusterSetUserParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     */
    setUserWith(param1: Matter.MTRDoorLockClusterSetUserParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    getUserWith(param1: Matter.MTRDoorLockClusterGetUserParams, completionHandler: (param0: [Matter.MTRDoorLockClusterGetUserResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    user(_with: Matter.MTRDoorLockClusterGetUserParams): Matter.MTRDoorLockClusterGetUserResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    clearUser(_with: Matter.MTRDoorLockClusterClearUserParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    clearUser(_with: Matter.MTRDoorLockClusterClearUserParams): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setCredentialWith(param1: Matter.MTRDoorLockClusterSetCredentialParams, completionHandler: (param0: [Matter.MTRDoorLockClusterSetCredentialResponseParams, Error])=> void): void;
    /**
     * @paramLabel _
     */
    setCredentialWith(param1: Matter.MTRDoorLockClusterSetCredentialParams): Matter.MTRDoorLockClusterSetCredentialResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    getCredentialStatus(_with: Matter.MTRDoorLockClusterGetCredentialStatusParams, completionHandler: (param0: [Matter.MTRDoorLockClusterGetCredentialStatusResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    credentialStatus(_with: Matter.MTRDoorLockClusterGetCredentialStatusParams): Matter.MTRDoorLockClusterGetCredentialStatusResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    clearCredential(_with: Matter.MTRDoorLockClusterClearCredentialParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    clearCredential(_with: Matter.MTRDoorLockClusterClearCredentialParams): void;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLockState(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeLockState(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLockState(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLockState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLockState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLockType(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeLockType(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLockType(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLockType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLockType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeActuatorEnabled(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeActuatorEnabled(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeActuatorEnabled(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeActuatorEnabled(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeActuatorEnabled(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeDoorState(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeDoorState(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeDoorState(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeDoorState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeDoorState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeDoorOpenEvents(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeDoorOpenEvents(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeDoorOpenEvents(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeDoorOpenEvents(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeDoorOpenEvents(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeDoorOpenEvents(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeDoorOpenEvents(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeDoorOpenEvents(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeDoorOpenEvents(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeDoorClosedEvents(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeDoorClosedEvents(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeDoorClosedEvents(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeDoorClosedEvents(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeDoorClosedEvents(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeDoorClosedEvents(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeDoorClosedEvents(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeDoorClosedEvents(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeDoorClosedEvents(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOpenPeriod(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOpenPeriod(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeOpenPeriod(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeOpenPeriod(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeOpenPeriod(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeOpenPeriod(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOpenPeriod(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOpenPeriod(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOpenPeriod(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfTotalUsersSupported(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfTotalUsersSupported(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfTotalUsersSupported(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfTotalUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfTotalUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfPINUsersSupported(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfPINUsersSupported(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfPINUsersSupported(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfPINUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfPINUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfRFIDUsersSupported(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfRFIDUsersSupported(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfRFIDUsersSupported(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfRFIDUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfRFIDUsersSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfWeekDaySchedulesSupportedPerUser(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfWeekDaySchedulesSupportedPerUser(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfWeekDaySchedulesSupportedPerUser(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfWeekDaySchedulesSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfWeekDaySchedulesSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfYearDaySchedulesSupportedPerUser(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfYearDaySchedulesSupportedPerUser(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfYearDaySchedulesSupportedPerUser(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfYearDaySchedulesSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfYearDaySchedulesSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfHolidaySchedulesSupported(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfHolidaySchedulesSupported(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfHolidaySchedulesSupported(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfHolidaySchedulesSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfHolidaySchedulesSupported(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeMaxPINCodeLength(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeMaxPINCodeLength(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeMaxPINCodeLength(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeMaxPINCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeMaxPINCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeMinPINCodeLength(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeMinPINCodeLength(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeMinPINCodeLength(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeMinPINCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeMinPINCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeMaxRFIDCodeLength(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeMaxRFIDCodeLength(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeMaxRFIDCodeLength(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeMaxRFIDCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeMaxRFIDCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeMinRFIDCodeLength(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeMinRFIDCodeLength(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeMinRFIDCodeLength(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeMinRFIDCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeMinRFIDCodeLength(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeCredentialRulesSupport(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeCredentialRulesSupport(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeCredentialRulesSupport(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeCredentialRulesSupport(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeCredentialRulesSupport(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNumberOfCredentialsSupportedPerUser(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeNumberOfCredentialsSupportedPerUser(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNumberOfCredentialsSupportedPerUser(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNumberOfCredentialsSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNumberOfCredentialsSupportedPerUser(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLanguage(completionHandler: (param0: [Swift.String, Error])=> void): void;
    readAttributeLanguage(): Swift.String;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeLanguage(withValue: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeLanguage(withValue: Swift.String): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeLanguage(withValue: Swift.String, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeLanguage(withValue: Swift.String, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLanguage(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLanguage(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLanguage(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Swift.String;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLEDSettings(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeLEDSettings(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeLEDSettings(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeLEDSettings(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeLEDSettings(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeLEDSettings(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLEDSettings(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLEDSettings(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLEDSettings(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeAutoRelockTime(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeAutoRelockTime(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeAutoRelockTime(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeAutoRelockTime(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeAutoRelockTime(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeAutoRelockTime(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAutoRelockTime(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAutoRelockTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAutoRelockTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSoundVolume(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSoundVolume(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeSoundVolume(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeSoundVolume(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeSoundVolume(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeSoundVolume(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSoundVolume(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSoundVolume(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSoundVolume(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOperatingMode(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOperatingMode(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeOperatingMode(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeOperatingMode(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeOperatingMode(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeOperatingMode(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOperatingMode(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOperatingMode(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOperatingMode(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSupportedOperatingModes(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSupportedOperatingModes(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSupportedOperatingModes(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSupportedOperatingModes(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSupportedOperatingModes(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeDefaultConfigurationRegister(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeDefaultConfigurationRegister(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeDefaultConfigurationRegister(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeDefaultConfigurationRegister(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeDefaultConfigurationRegister(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnableLocalProgramming(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnableLocalProgramming(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnableLocalProgramming(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnableLocalProgramming(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnableLocalProgramming(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnableLocalProgramming(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnableLocalProgramming(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnableLocalProgramming(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnableLocalProgramming(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnableOneTouchLocking(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnableOneTouchLocking(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnableOneTouchLocking(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnableOneTouchLocking(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnableOneTouchLocking(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnableOneTouchLocking(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnableOneTouchLocking(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnableOneTouchLocking(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnableOneTouchLocking(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnableInsideStatusLED(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnableInsideStatusLED(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnableInsideStatusLED(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnableInsideStatusLED(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnableInsideStatusLED(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnableInsideStatusLED(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnableInsideStatusLED(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnableInsideStatusLED(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnableInsideStatusLED(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeEnablePrivacyModeButton(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeEnablePrivacyModeButton(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeEnablePrivacyModeButton(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeEnablePrivacyModeButton(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeEnablePrivacyModeButton(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeEnablePrivacyModeButton(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEnablePrivacyModeButton(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEnablePrivacyModeButton(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEnablePrivacyModeButton(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeLocalProgrammingFeatures(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeLocalProgrammingFeatures(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeLocalProgrammingFeatures(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeLocalProgrammingFeatures(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeLocalProgrammingFeatures(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeLocalProgrammingFeatures(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeLocalProgrammingFeatures(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeLocalProgrammingFeatures(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeLocalProgrammingFeatures(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeWrongCodeEntryLimit(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeWrongCodeEntryLimit(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeWrongCodeEntryLimit(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeWrongCodeEntryLimit(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeWrongCodeEntryLimit(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeWrongCodeEntryLimit(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeWrongCodeEntryLimit(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeWrongCodeEntryLimit(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeWrongCodeEntryLimit(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUserCodeTemporaryDisableTime(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUserCodeTemporaryDisableTime(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUserCodeTemporaryDisableTime(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUserCodeTemporaryDisableTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUserCodeTemporaryDisableTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSendPINOverTheAir(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSendPINOverTheAir(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeSendPINOverTheAir(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeSendPINOverTheAir(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeSendPINOverTheAir(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeSendPINOverTheAir(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSendPINOverTheAir(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSendPINOverTheAir(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSendPINOverTheAir(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRequirePINforRemoteOperation(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRequirePINforRemoteOperation(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeRequirePINforRemoteOperation(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeRequirePINforRemoteOperation(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeRequirePINforRemoteOperation(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeRequirePINforRemoteOperation(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRequirePINforRemoteOperation(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRequirePINforRemoteOperation(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRequirePINforRemoteOperation(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeExpiringUserTimeout(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeExpiringUserTimeout(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeExpiringUserTimeout(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeExpiringUserTimeout(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeExpiringUserTimeout(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeExpiringUserTimeout(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeExpiringUserTimeout(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeExpiringUserTimeout(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeExpiringUserTimeout(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeGeneratedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeGeneratedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeGeneratedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAcceptedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAcceptedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAcceptedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAttributeList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAttributeList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAttributeList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeFeatureMap(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeFeatureMap(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeFeatureMap(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeClusterRevision(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeClusterRevision(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeClusterRevision(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
}