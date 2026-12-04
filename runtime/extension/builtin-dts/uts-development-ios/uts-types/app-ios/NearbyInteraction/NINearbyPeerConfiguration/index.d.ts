import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NearbyInteraction from 'NearbyInteraction';

/**
 * A configuration that enables interaction between iOS or watchOS devices.
 */
export class NINearbyPeerConfiguration extends NearbyInteraction.NIConfiguration{
    /**
     * A value that uniquely identifies the other peer in the interaction session.
     */
    peerDiscoveryToken: NearbyInteraction.NIDiscoveryToken
    /**
     * Creates a configuration for interaction between devices, including iPhone and Apple Watch.
     * @paramLabel peerToken
     */
    constructor(peerToken: NearbyInteraction.NIDiscoveryToken);
    /**
     * A Boolean value that combines the spatial awareness of ARKit with Nearby Interaction to improve the accuracy of a nearby object's position.
     */
    isCameraAssistanceEnabled: Swift.Bool
}