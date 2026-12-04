import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRThermostatFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static heating: Matter.MTRThermostatFeature
    static cooling: Matter.MTRThermostatFeature
    static occupancy: Matter.MTRThermostatFeature
    static schedule: Matter.MTRThermostatFeature
    static setback: Matter.MTRThermostatFeature
    static automode: Matter.MTRThermostatFeature
}