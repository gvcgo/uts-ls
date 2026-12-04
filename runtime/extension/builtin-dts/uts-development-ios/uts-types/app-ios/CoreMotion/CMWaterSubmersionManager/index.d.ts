import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

export class CMWaterSubmersionManager extends ObjectiveC.NSObject{
    delegate: CoreMotion.CMWaterSubmersionManagerDelegate
    static waterSubmersionAvailable: Swift.Bool
    static authorizationStatus: CoreMotion.CMAuthorizationStatus
    constructor();
}