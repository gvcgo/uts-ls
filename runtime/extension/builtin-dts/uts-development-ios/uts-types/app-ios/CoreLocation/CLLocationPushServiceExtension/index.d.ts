import * as CoreLocation from 'CoreLocation';

/**
 * A protocol that provides the entry point for the Location Push Service Extension.
 */
export interface CLLocationPushServiceExtension<CLLocationPushServiceExtension> extends NSObjectProtocol{
    /**
     * The system calls this function when the device receives a location push for your app.
     * @paramLabel _
     * @paramLabel completion
     */
    didReceiveLocationPushPayload<CLLocationPushServiceExtension>(param1: , completion: (param0: void)=> void): void;
    /**
     * The system calls this function when the device receives a location push for your app.
     * @paramLabel _
     */
    didReceiveLocationPushPayload<CLLocationPushServiceExtension>(param1: ): void;
    /**
     * A function the system calls before terminating the service extension.
     */
    serviceExtensionWillTerminate<CLLocationPushServiceExtension>(): void;
}