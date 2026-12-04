import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object that creates and maintains a persistent network connection to a local push server.
 */
export class NEAppPushProvider extends NetworkExtension.NEProvider{
    /**
     * A dictionary that contains current vendor-specific configuration parameters.
     */
    providerConfiguration: 
    /**
     * Indicates that the framework has started the provider.
     * @paramLabel completionHandler
     */
    start(completionHandler: (param0: (Error))=> void): void;
    /**
     * Indicates that the framework has started the provider.
     */
    start(): void;
    /**
     * Indicates that the framework needs to stop the provider.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stop(_with: NetworkExtension.NEProviderStopReason, completionHandler: (param0: void)=> void): void;
    /**
     * Indicates that the framework needs to stop the provider.
     * @paramLabel with
     */
    stop(_with: NetworkExtension.NEProviderStopReason): void;
    /**
     * Informs the manager about an incoming call.
     * @paramLabel userInfo
     */
    reportIncomingCall(userInfo: ): void;
    /**
     * Indicates a periodic status check from the framework to the provider.
     */
    handleTimerEvent(): void;
    constructor();
}