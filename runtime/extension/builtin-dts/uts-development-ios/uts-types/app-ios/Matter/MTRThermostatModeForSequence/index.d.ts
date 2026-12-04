import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRThermostatModeForSequence{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static heatSetpointFieldPresent: Matter.MTRThermostatModeForSequence
    static coolSetpointFieldPresent: Matter.MTRThermostatModeForSequence
}