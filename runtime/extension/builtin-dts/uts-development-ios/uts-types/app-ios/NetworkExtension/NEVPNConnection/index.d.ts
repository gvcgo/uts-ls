import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to start and stop a Personal VPN connection and get its status.
 */
export class NEVPNConnection extends ObjectiveC.NSObject{
    /**
     * Start the process of connecting the VPN.
     */
    startVPNTunnel(): void;
    /**
     * Start the process of connecting the VPN.
     * @paramLabel options
     */
    startVPNTunnel(options: ): void;
    /**
     * Start the process of disconnecting the VPN.
     */
    stopVPNTunnel(): void;
    /**
     * @paramLabel completionHandler
     */
    fetchLastDisconnectError(completionHandler: (param0: (Error))=> void): void;
    fetchLastDisconnectError(): void;
    /**
     * The current status of the VPN connection.
     */
    status: NetworkExtension.NEVPNStatus
    /**
     * The date and time when the connection status changed to 
.
     */
    connectedDate: Foundation.Date
    manager: NetworkExtension.NEVPNManager
    constructor();
}