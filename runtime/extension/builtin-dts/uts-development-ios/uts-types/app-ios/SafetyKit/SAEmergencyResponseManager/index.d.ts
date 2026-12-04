export * from "./VoiceCallStatus"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SafetyKit from 'SafetyKit';

export class SAEmergencyResponseManager extends ObjectiveC.NSObject{
    delegate: SafetyKit.SAEmergencyResponseDelegate
    /**
     * @paramLabel toPhoneNumber
     * @paramLabel completionHandler
     */
    dialVoiceCall(toPhoneNumber: Swift.String, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel toPhoneNumber
     */
    dialVoiceCall(toPhoneNumber: Swift.String): Swift.Bool;
    constructor();
}