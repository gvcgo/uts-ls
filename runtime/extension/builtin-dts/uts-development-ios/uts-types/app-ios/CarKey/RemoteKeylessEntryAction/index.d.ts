export * from "./ExecutionRequest"

import * as Swift from 'Swift';
import * as CarKey from 'CarKey';

export class RemoteKeylessEntryAction{
    functionID: CarKey.FunctionIdentifier
    actionID: CarKey.ActionIdentifier
    recipientVehicleID: Swift.String
    /**
     * @paramLabel functionID
     * @paramLabel actionID
     * @paramLabel vehicleID
     */
    constructor(functionID: CarKey.FunctionIdentifier, actionID: CarKey.ActionIdentifier, vehicleID: Swift.String);
}