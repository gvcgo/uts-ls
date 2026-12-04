import * as ObjectiveC from 'ObjectiveC';
import * as SafetyKit from 'SafetyKit';
import * as Swift from 'Swift';

export class SACrashDetectionManager extends ObjectiveC.NSObject{
    static isAvailable: Swift.Bool
    authorizationStatus: SafetyKit.SAAuthorizationStatus
    delegate: SafetyKit.SACrashDetectionDelegate
    /**
     * @paramLabel completionHandler
     */
    requestAuthorization(completionHandler: (param0: [SafetyKit.SAAuthorizationStatus, Error])=> void): void;
    requestAuthorization(): SafetyKit.SAAuthorizationStatus;
    constructor();
}