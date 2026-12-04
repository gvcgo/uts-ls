export * from "./VerticalDirectionEstimate"
export * from "./RemovalReason"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NearbyInteraction from 'NearbyInteraction';

/**
 * Location information for a peer device in an interaction session.
 */
export class NINearbyObject extends ObjectiveC.NSObject{
    /**
     * A unique identifier for a peer device in the session.
     */
    discoveryToken: NearbyInteraction.NIDiscoveryToken
    /**
     * The estimation of a nearby object's vertical position as it relates to the user's device.
     */
    verticalDirectionEstimate: NearbyInteraction.NINearbyObject.VerticalDirectionEstimate
    /**
     * The distance from the user's device to the peer device in meters.
     */
    distance: Swift.Float
    /**
     * A vector that points from the user's device in the direction of the peer device.
     */
    direction: Swift.SIMD3<Swift.Float>
    /**
     * An angle in radians that indicates the azimuthal direction to the nearby object.
     */
    horizontalAngle: Swift.Float
}