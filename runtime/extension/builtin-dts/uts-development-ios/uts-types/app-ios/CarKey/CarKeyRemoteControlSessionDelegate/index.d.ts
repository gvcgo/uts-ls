import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CarKey from 'CarKey';

export interface CarKeyRemoteControlSessionDelegate{
    /**
     * @paramLabel _
     * @paramLabel didInvalidateWithError
     */
    remoteControlSession<CarKeyRemoteControlSessionDelegate>(param1: CarKey.CarKeyRemoteControlSession, didInvalidateWithError: CarKey.CarKeyErrorCode): void;
    /**
     * @paramLabel _
     * @paramLabel vehicleDidUpdateReport
     */
    remoteControlSession<CarKeyRemoteControlSessionDelegate>(param1: CarKey.CarKeyRemoteControlSession, vehicleDidUpdateReport: CarKey.VehicleReport): void;
    /**
     * @paramLabel _
     * @paramLabel didReceivePassthroughData
     * @paramLabel fromVehicle
     */
    remoteControlSession<CarKeyRemoteControlSessionDelegate>(param1: CarKey.CarKeyRemoteControlSession, didReceivePassthroughData: Foundation.Data, fromVehicle: Swift.String): void;
}