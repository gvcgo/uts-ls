import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * An object that manages and advertises peripheral services exposed by this app.
 */
export class CBPeripheralManager extends CoreBluetooth.CBManager{
    /**
     * The delegate object specified to receive peripheral events.
     */
    delegate: CoreBluetooth.CBPeripheralManagerDelegate
    /**
     * A Boolean value that indicates whether the peripheral is advertising data.
     */
    isAdvertising: Swift.Bool
    /**
     * Returns the app’s authorization status for sharing data while in the background.
     */
    static authorizationStatus(): CoreBluetooth.CBPeripheralManagerAuthorizationStatus;
    /**
     * Initializes the peripheral manager with a specified delegate, dispatch queue, and initialization options.
     */
    constructor();
    /**
     * Initializes the peripheral manager with a specified delegate, dispatch queue, and initialization options.
     * @paramLabel delegate
     * @paramLabel queue
     */
    constructor(delegate: CoreBluetooth.CBPeripheralManagerDelegate, queue: Dispatch.DispatchQueue);
    /**
     * Initializes the peripheral manager with a specified delegate, dispatch queue, and initialization options.
     * @paramLabel delegate
     * @paramLabel queue
     * @paramLabel options
     */
    constructor(delegate: CoreBluetooth.CBPeripheralManagerDelegate, queue: Dispatch.DispatchQueue, options: );
    /**
     * Advertises peripheral manager data.
     * @paramLabel _
     */
    startAdvertising(param1: ): void;
    /**
     * Stops advertising peripheral manager data.
     */
    stopAdvertising(): void;
    /**
     * Sets the desired connection latency for an existing connection to a central device.
     * @paramLabel _
     * @paramLabel for
     */
    setDesiredConnectionLatency(param1: CoreBluetooth.CBPeripheralManagerConnectionLatency, _for: CoreBluetooth.CBCentral): void;
    /**
     * Publishes a service and any of its associated characteristics and characteristic descriptors to the local GATT database.
     * @paramLabel _
     */
    add(param1: CoreBluetooth.CBMutableService): void;
    /**
     * Removes a specified published service from the local GATT database.
     * @paramLabel _
     */
    remove(param1: CoreBluetooth.CBMutableService): void;
    /**
     * Removes all published services from the local GATT database.
     */
    removeAllServices(): void;
    /**
     * Responds to a read or write request from a connected central.
     * @paramLabel to
     * @paramLabel withResult
     */
    respond(to: CoreBluetooth.CBATTRequest, withResult: CoreBluetooth.CBATTError.Code): void;
    /**
     * Send an updated characteristic value to one or more subscribed centrals, using a notification or indication.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel onSubscribedCentrals
     */
    updateValue(param1: Foundation.Data, _for: CoreBluetooth.CBMutableCharacteristic, onSubscribedCentrals: CoreBluetooth.CBCentral[]): Swift.Bool;
    /**
     * Creates a listener for incoming L2CAP channel connections.
     * @paramLabel withEncryption
     */
    publishL2CAPChannel(withEncryption: Swift.Bool): void;
    /**
     * Removes a published service from the local system.
     * @paramLabel _
     */
    unpublishL2CAPChannel(param1: Swift.UInt16): void;
}