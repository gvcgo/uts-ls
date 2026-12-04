export * from "./Response"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as SafetyKit from 'SafetyKit';
import * as Foundation from 'Foundation';

export class SACrashDetectionEvent extends ObjectiveC.NSObject{
    date: Foundation.Date
    response: SafetyKit.SACrashDetectionEvent.Response
    location: CoreLocation.CLLocation
}