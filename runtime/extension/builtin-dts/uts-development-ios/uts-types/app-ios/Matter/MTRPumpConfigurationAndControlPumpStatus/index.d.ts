import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRPumpConfigurationAndControlPumpStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static deviceFault: Matter.MTRPumpConfigurationAndControlPumpStatus
    static supplyfault: Matter.MTRPumpConfigurationAndControlPumpStatus
    static speedLow: Matter.MTRPumpConfigurationAndControlPumpStatus
    static speedHigh: Matter.MTRPumpConfigurationAndControlPumpStatus
    static localOverride: Matter.MTRPumpConfigurationAndControlPumpStatus
    static running: Matter.MTRPumpConfigurationAndControlPumpStatus
    static remotePressure: Matter.MTRPumpConfigurationAndControlPumpStatus
    static remoteFlow: Matter.MTRPumpConfigurationAndControlPumpStatus
    static remoteTemperature: Matter.MTRPumpConfigurationAndControlPumpStatus
}