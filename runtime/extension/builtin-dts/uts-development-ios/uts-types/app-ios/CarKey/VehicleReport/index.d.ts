import * as Foundation from 'Foundation';
import * as CarKey from 'CarKey';
import * as Swift from 'Swift';

export class VehicleReport{
    identifier: Swift.String
    isConnected: Swift.Bool
    supportedFunctions: CarKey.FunctionIdentifier[]
    /**
     * @paramLabel for
     */
    status(_for: CarKey.FunctionIdentifier): CarKey.FunctionStatus;
    /**
     * @paramLabel for
     */
    proprietaryData(_for: CarKey.FunctionIdentifier): Foundation.Data;
}