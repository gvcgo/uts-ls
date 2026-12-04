import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An abstract base class for all NetworkExtension providers.
 */
export class NEProvider extends ObjectiveC.NSObject{
    /**
     * Handle a sleep event.
     * @paramLabel completionHandler
     */
    sleep(completionHandler: (param0: void)=> void): void;
    /**
     * Handle a sleep event.
     */
    sleep(): void;
    /**
     * Handle a wake event.
     */
    wake(): void;
    /**
     * Create a TCP connection.
     * @paramLabel to
     * @paramLabel enableTLS
     * @paramLabel tlsParameters
     * @paramLabel delegate
     */
    createTCPConnection(to: NetworkExtension.NWEndpoint, enableTLS: Swift.Bool, tlsParameters: NetworkExtension.NWTLSParameters, delegate: any): NetworkExtension.NWTCPConnection;
    /**
     * Create a UDP session.
     * @paramLabel to
     * @paramLabel from
     */
    createUDPSession(to: NetworkExtension.NWEndpoint, from: NetworkExtension.NWHostEndpoint): NetworkExtension.NWUDPSession;
    /**
     * Call this method from your 
 subclass if you want to display a message to the user.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    displayMessage(param1: Swift.String, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * The current default network path used for connections created by the provider.
     */
    defaultPath: NetworkExtension.NWPath
    constructor();
}