import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRThermostatDayOfWeek{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static sunday: Matter.MTRThermostatDayOfWeek
    static monday: Matter.MTRThermostatDayOfWeek
    static tuesday: Matter.MTRThermostatDayOfWeek
    static wednesday: Matter.MTRThermostatDayOfWeek
    static thursday: Matter.MTRThermostatDayOfWeek
    static friday: Matter.MTRThermostatDayOfWeek
    static saturday: Matter.MTRThermostatDayOfWeek
    static awayOrVacation: Matter.MTRThermostatDayOfWeek
}