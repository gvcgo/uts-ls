import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * An object you use to download and install a carrier eSIM.
 */
export class CTCellularPlanProvisioning extends ObjectiveC.NSObject{
    supportsEmbeddedSIM: Swift.Bool
    /**
     * Indicates whether the device supports eSIM.
     */
    supportsCellularPlan(): Swift.Bool;
    /**
     * Starts the provisioning process for a specified eSIM.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    addPlan(_with: CoreTelephony.CTCellularPlanProvisioningRequest, completionHandler: (param0: (CoreTelephony.CTCellularPlanProvisioningAddPlanResult))=> void): void;
    /**
     * Starts the provisioning process for a specified eSIM.
     * @paramLabel with
     */
    addPlan(_with: CoreTelephony.CTCellularPlanProvisioningRequest): CoreTelephony.CTCellularPlanProvisioningAddPlanResult;
    constructor();
}