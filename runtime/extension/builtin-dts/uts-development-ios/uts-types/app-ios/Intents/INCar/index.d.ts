export * from "./HeadUnit"
export * from "./ChargingConnectorType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCar extends ObjectiveC.NSObject{
    /**
     * @paramLabel carIdentifier
     * @paramLabel displayName
     * @paramLabel year
     * @paramLabel make
     * @paramLabel model
     * @paramLabel color
     * @paramLabel headUnit
     * @paramLabel supportedChargingConnectors
     */
    constructor(carIdentifier: Swift.String, displayName: Swift.String, year: Swift.String, make: Swift.String, model: Swift.String, color: CoreGraphics.CGColor, headUnit: Intents.INCar.HeadUnit, supportedChargingConnectors: Intents.INCar.ChargingConnectorType[]);
    carIdentifier: Swift.String
    displayName: Swift.String
    year: Swift.String
    make: Swift.String
    model: Swift.String
    color: CoreGraphics.CGColor
    headUnit: Intents.INCar.HeadUnit
    supportedChargingConnectors: Intents.INCar.ChargingConnectorType[]
    /**
     * @paramLabel _
     * @paramLabel for
     */
    setMaximumPower(param1: Foundation.Measurement<Foundation.UnitPower>, _for: Intents.INCar.ChargingConnectorType): void;
    /**
     * @paramLabel for
     */
    maximumPower(_for: Intents.INCar.ChargingConnectorType): Foundation.Measurement<Foundation.UnitPower>;
}