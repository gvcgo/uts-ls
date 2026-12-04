import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NearbyInteraction from 'NearbyInteraction';

/**
 * A configuration that enables interaction between iPhone and third-party accessories.
 */
export class NINearbyAccessoryConfiguration extends NearbyInteraction.NIConfiguration{
    /**
     * An identifier for the accessory in a session.
     */
    accessoryDiscoveryToken: NearbyInteraction.NIDiscoveryToken
    /**
     * A Boolean value that combines the spatial awareness of ARKit with Nearby Interaction to improve the accuracy of a nearby object's position.
     */
    isCameraAssistanceEnabled: Swift.Bool
    /**
     * Creates a configuration for an accessory with the given Bluetooth peer identifier.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Creates a configuration for an accessory with the given Bluetooth peer identifier.
     * @paramLabel accessoryData
     * @paramLabel bluetoothPeerIdentifier
     */
    constructor(accessoryData: Foundation.Data, bluetoothPeerIdentifier: Foundation.UUID);
}