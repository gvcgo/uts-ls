import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

export class CMWaterTemperature extends ObjectiveC.NSObject{
    date: Foundation.Date
    temperature: Foundation.Measurement<Foundation.UnitTemperature>
    temperatureUncertainty: Foundation.Measurement<Foundation.UnitTemperature>
    constructor();
}