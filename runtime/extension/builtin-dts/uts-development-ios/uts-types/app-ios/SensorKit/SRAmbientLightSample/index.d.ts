export * from "./Chromaticity"
export * from "./SensorPlacement"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SensorKit from 'SensorKit';

/**
 * The amount of ambient light in the user’s environment.
 */
export class SRAmbientLightSample extends ObjectiveC.NSObject{
    /**
     * The light’s location relative to the sensor.
     */
    placement: SensorKit.SRAmbientLightSample.SensorPlacement
    /**
     * A coordinate pair that describes the sample’s light brightness and tint.
     */
    chromaticity: SensorKit.SRAmbientLightSample.Chromaticity
    /**
     * An object that describes the sample’s luminous flux.
     */
    lux: Foundation.Measurement<Foundation.UnitIlluminance>
    constructor();
}