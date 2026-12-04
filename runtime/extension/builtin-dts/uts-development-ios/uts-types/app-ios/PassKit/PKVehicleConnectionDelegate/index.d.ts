import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

export interface PKVehicleConnectionDelegate<PKVehicleConnectionDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    sessionDidChange<PKVehicleConnectionDelegate>(param1: PassKit.PKVehicleConnectionSessionConnectionState): void;
    /**
     * @paramLabel _
     */
    sessionDidReceive<PKVehicleConnectionDelegate>(param1: Foundation.Data): void;
}