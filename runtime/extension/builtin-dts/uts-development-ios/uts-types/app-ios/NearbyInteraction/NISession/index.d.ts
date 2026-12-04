import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as Dispatch from 'Dispatch';
import * as NearbyInteraction from 'NearbyInteraction';
import * as Swift from 'Swift';

/**
 * An object that identifies a unique connection between two peer devices.
 */
export class NISession extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the device supports basic interaction-session functionality.
     */
    static isSupported: Swift.Bool
    /**
     * An object that communicates the device's supported framework features.
     */
    static deviceCapabilities: NearbyInteraction.NIDeviceCapability
    /**
     * An object that the framework notifies of session events.
     */
    delegate: NearbyInteraction.NISessionDelegate
    /**
     * The dispatch queue on which the session invokes delegate callbacks.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * A temporary, random identifier for a device.
     */
    discoveryToken: NearbyInteraction.NIDiscoveryToken
    /**
     * The configuration run by the session.
     */
    configuration: NearbyInteraction.NIConfiguration
    /**
     * Starts a session with a nearby peer.
     * @paramLabel _
     */
    run(param1: NearbyInteraction.NIConfiguration): void;
    /**
     * Stops sending distance and direction updates to the peer. 
     */
    pause(): void;
    /**
     * Stops a running session.
     */
    invalidate(): void;
    constructor();
    /**
     * Returns a world transform to integrate a nearby object in an AR experience.
     * @paramLabel for
     */
    worldTransform(_for: NearbyInteraction.NINearbyObject): simd.simd_float4x4;
}