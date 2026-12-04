import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterDoorLock extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    lockDoor(_with: Matter.MTRDoorLockClusterLockDoorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    lockDoor(_with: Matter.MTRDoorLockClusterLockDoorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    unlockDoor(_with: Matter.MTRDoorLockClusterUnlockDoorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    unlockDoor(_with: Matter.MTRDoorLockClusterUnlockDoorParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    unlockWithTimeout(_with: Matter.MTRDoorLockClusterUnlockWithTimeoutParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    unlockWithTimeout(_with: Matter.MTRDoorLockClusterUnlockWithTimeoutParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setWeekDayScheduleWith(param1: Matter.MTRDoorLockClusterSetWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setWeekDayScheduleWith(param1: Matter.MTRDoorLockClusterSetWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getWeekDaySchedule(_with: Matter.MTRDoorLockClusterGetWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterGetWeekDayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    weekDaySchedule(_with: Matter.MTRDoorLockClusterGetWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterGetWeekDayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    clearWeekDaySchedule(_with: Matter.MTRDoorLockClusterClearWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    clearWeekDaySchedule(_with: Matter.MTRDoorLockClusterClearWeekDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setYearDayScheduleWith(param1: Matter.MTRDoorLockClusterSetYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setYearDayScheduleWith(param1: Matter.MTRDoorLockClusterSetYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getYearDaySchedule(_with: Matter.MTRDoorLockClusterGetYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterGetYearDayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    yearDaySchedule(_with: Matter.MTRDoorLockClusterGetYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterGetYearDayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    clearYearDaySchedule(_with: Matter.MTRDoorLockClusterClearYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    clearYearDaySchedule(_with: Matter.MTRDoorLockClusterClearYearDayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setHolidayScheduleWith(param1: Matter.MTRDoorLockClusterSetHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setHolidayScheduleWith(param1: Matter.MTRDoorLockClusterSetHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getHolidaySchedule(_with: Matter.MTRDoorLockClusterGetHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterGetHolidayScheduleResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    holidaySchedule(_with: Matter.MTRDoorLockClusterGetHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterGetHolidayScheduleResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    clearHolidaySchedule(_with: Matter.MTRDoorLockClusterClearHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    clearHolidaySchedule(_with: Matter.MTRDoorLockClusterClearHolidayScheduleParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setUserWith(param1: Matter.MTRDoorLockClusterSetUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setUserWith(param1: Matter.MTRDoorLockClusterSetUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getUserWith(param1: Matter.MTRDoorLockClusterGetUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterGetUserResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    user(_with: Matter.MTRDoorLockClusterGetUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterGetUserResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    clearUser(_with: Matter.MTRDoorLockClusterClearUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    clearUser(_with: Matter.MTRDoorLockClusterClearUserParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    setCredentialWith(param1: Matter.MTRDoorLockClusterSetCredentialParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterSetCredentialResponseParams, Error])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    setCredentialWith(param1: Matter.MTRDoorLockClusterSetCredentialParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterSetCredentialResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getCredentialStatus(_with: Matter.MTRDoorLockClusterGetCredentialStatusParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRDoorLockClusterGetCredentialStatusResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    credentialStatus(_with: Matter.MTRDoorLockClusterGetCredentialStatusParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRDoorLockClusterGetCredentialStatusResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    clearCredential(_with: Matter.MTRDoorLockClusterClearCredentialParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    clearCredential(_with: Matter.MTRDoorLockClusterClearCredentialParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeLockState(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLockType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActuatorEnabled(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDoorState(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDoorOpenEvents(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeDoorOpenEvents(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeDoorOpenEvents(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeDoorClosedEvents(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeDoorClosedEvents(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeDoorClosedEvents(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeOpenPeriod(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOpenPeriod(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOpenPeriod(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfTotalUsersSupported(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfPINUsersSupported(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfRFIDUsersSupported(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfWeekDaySchedulesSupportedPerUser(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfYearDaySchedulesSupportedPerUser(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfHolidaySchedulesSupported(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxPINCodeLength(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinPINCodeLength(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxRFIDCodeLength(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinRFIDCodeLength(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCredentialRulesSupport(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNumberOfCredentialsSupportedPerUser(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLanguage(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLanguage(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLanguage(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeLEDSettings(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLEDSettings(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLEDSettings(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeAutoRelockTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeAutoRelockTime(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeAutoRelockTime(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeSoundVolume(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeSoundVolume(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeSoundVolume(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeOperatingMode(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeOperatingMode(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeOperatingMode(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeSupportedOperatingModes(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDefaultConfigurationRegister(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeEnableLocalProgramming(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeEnableLocalProgramming(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeEnableLocalProgramming(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeEnableOneTouchLocking(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeEnableOneTouchLocking(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeEnableOneTouchLocking(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeEnableInsideStatusLED(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeEnableInsideStatusLED(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeEnableInsideStatusLED(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeEnablePrivacyModeButton(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeEnablePrivacyModeButton(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeEnablePrivacyModeButton(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeLocalProgrammingFeatures(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLocalProgrammingFeatures(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLocalProgrammingFeatures(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeWrongCodeEntryLimit(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeWrongCodeEntryLimit(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeWrongCodeEntryLimit(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeUserCodeTemporaryDisableTime(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeUserCodeTemporaryDisableTime(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeSendPINOverTheAir(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeSendPINOverTheAir(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeSendPINOverTheAir(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeRequirePINforRemoteOperation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeRequirePINforRemoteOperation(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeRequirePINforRemoteOperation(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeExpiringUserTimeout(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeExpiringUserTimeout(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeExpiringUserTimeout(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}