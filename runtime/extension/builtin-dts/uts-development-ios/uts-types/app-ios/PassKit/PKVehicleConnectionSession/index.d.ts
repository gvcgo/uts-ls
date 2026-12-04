import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

export class PKVehicleConnectionSession extends ObjectiveC.NSObject{
    delegate: PassKit.PKVehicleConnectionDelegate
    connectionStatus: PassKit.PKVehicleConnectionSessionConnectionState
    /**
     * @paramLabel for
     * @paramLabel delegate
     * @paramLabel completion
     */
    static session(_for: PassKit.PKSecureElementPass, delegate: PassKit.PKVehicleConnectionDelegate, completion: (param0: [PassKit.PKVehicleConnectionSession, Error])=> void): void;
    /**
     * @paramLabel for
     * @paramLabel delegate
     */
    static session(_for: PassKit.PKSecureElementPass, delegate: PassKit.PKVehicleConnectionDelegate): PassKit.PKVehicleConnectionSession;
    /**
     * @paramLabel _
     */
    send(param1: Foundation.Data): void;
    invalidate(): void;
}