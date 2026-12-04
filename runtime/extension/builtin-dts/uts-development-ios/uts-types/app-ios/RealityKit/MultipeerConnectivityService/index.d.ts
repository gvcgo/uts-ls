import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * A service that provides scene synchronization among all peers in a multipeer
 
connectivity session.
 */
export class MultipeerConnectivityService{
    /**
     * The multipeer connectivity session used by the service.
     */
    session: MultipeerConnectivity.MCSession
    /**
     * Creates a new connectivity service.
     * @paramLabel session
     */
    constructor(session: MultipeerConnectivity.MCSession);
    /**
     * Configures handshake and timeout settings.
     * @paramLabel count
     * @paramLabel timeoutMs
     */
    setHandshake(count: Swift.UInt32, timeoutMs: Swift.UInt32): void;
    /**
     * Gets the entity with the given identifier.
     * @paramLabel for
     */
    entity(_for: Swift.UInt64): RealityKit.Entity;
    /**
     * Gets the device that owns a given entity.
     * @paramLabel of
     */
    owner(of: RealityKit.Entity): RealityKit.SynchronizationPeerID;
    /**
     * Transfers ownership of the given entity to the named network device.
     * @paramLabel of
     * @paramLabel toPeer
     */
    giveOwnership(of: RealityKit.Entity, toPeer: RealityKit.SynchronizationPeerID): Swift.Bool;
    /**
     * Begins multipeer synchronization.
     */
    startSync(): void;
    /**
     * Stops multipeer synchronization.
     */
    stopSync(): void;
}