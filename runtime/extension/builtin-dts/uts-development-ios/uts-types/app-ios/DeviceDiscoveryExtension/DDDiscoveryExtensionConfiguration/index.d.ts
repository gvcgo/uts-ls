import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';

export class DDDiscoveryExtensionConfiguration<T>{
    /**
     * @paramLabel discoveryExtension
     */
    constructor<T>(discoveryExtension: T);
    /**
     * @paramLabel connection
     */
    accept<T>(connection: Foundation.NSXPCConnection): Swift.Bool;
}