export * from "./DepthState"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

export class CMWaterSubmersionMeasurement extends ObjectiveC.NSObject{
    date: Foundation.Date
    depth: Foundation.Measurement<Foundation.UnitLength>
    pressure: Foundation.Measurement<Foundation.UnitPressure>
    surfacePressure: Foundation.Measurement<Foundation.UnitPressure>
    submersionState: CoreMotion.CMWaterSubmersionMeasurement.DepthState
    constructor();
}