import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CarKey from 'CarKey';

export class CarKeyRemoteControlSession{
    vehicleReports: CarKey.VehicleReport[]
    end(): void;
    /**
     * @paramLabel _
     */
    perform(param1: CarKey.RemoteKeylessEntryAction): CarKey.RemoteKeylessEntryAction.ExecutionRequest;
    /**
     * @paramLabel _
     */
    perform(param1: CarKey.RemoteKeylessEntryEnduringAction): CarKey.RemoteKeylessEntryEnduringAction.EnduringExecutionRequest;
    /**
     * @paramLabel _
     * @paramLabel toVehicle
     */
    sendPassthroughData(param1: Foundation.Data, toVehicle: Swift.String): void;
    /**
     * @paramLabel forVehicle
     */
    isPassiveEntryAvailable(forVehicle: Swift.String): Swift.Bool;
}