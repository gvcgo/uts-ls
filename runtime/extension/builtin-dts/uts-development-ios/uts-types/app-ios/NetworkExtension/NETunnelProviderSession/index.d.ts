import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * An object to start and stop a tunnel connection and get its status.
 */
export class NETunnelProviderSession extends NetworkExtension.NEVPNConnection{
    /**
     * Start the process of connecting the tunnel.
     * @paramLabel options
     */
    startTunnel(options: ): void;
    /**
     * Start the process of disconnecting the tunnel.
     */
    stopTunnel(): void;
    /**
     * Send a message to the Tunnel Provider extension. If the extension is not running, it should be launched to handle the message. If this method can’t start sending the message it reports an error in the 
 parameter. If an error occurs while sending the message or returning the result, 
 should be sent to the response handler as notification.
     * @paramLabel _
     * @paramLabel responseHandler
     */
    sendProviderMessage(param1: Foundation.Data, responseHandler: (param0: (Foundation.Data))=> void): void;
    constructor();
}