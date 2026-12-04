import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetCarPowerLevelStatusIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetCarPowerLevelStatusIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetCarPowerLevelStatusIntentResponseCode
    carIdentifier: Swift.String
    distanceRemaining: Foundation.Measurement<Foundation.UnitLength>
    maximumDistance: Foundation.Measurement<Foundation.UnitLength>
    distanceRemainingElectric: Foundation.Measurement<Foundation.UnitLength>
    maximumDistanceElectric: Foundation.Measurement<Foundation.UnitLength>
    distanceRemainingFuel: Foundation.Measurement<Foundation.UnitLength>
    maximumDistanceFuel: Foundation.Measurement<Foundation.UnitLength>
    consumptionFormulaArguments: 
    chargingFormulaArguments: 
    dateOfLastStateUpdate: Foundation.DateComponents
    activeConnector: Intents.INCar.ChargingConnectorType
    maximumBatteryCapacity: Foundation.Measurement<Foundation.UnitEnergy>
    currentBatteryCapacity: Foundation.Measurement<Foundation.UnitEnergy>
    minimumBatteryCapacity: Foundation.Measurement<Foundation.UnitEnergy>
    fuelPercentRemaining: Swift.Float
    chargePercentRemaining: Swift.Float
    charging: Swift.Bool
    minutesToFull: Swift.Int
}