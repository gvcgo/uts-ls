export * from "./Feature"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * An object that scans for, discovers, connects to, and manages peripherals.
 */
export class CBCentralManager extends CoreBluetooth.CBManager{
    /**
     * The delegate object that you want to receive central manager events.
     */
    delegate: CoreBluetooth.CBCentralManagerDelegate
    /**
     * A Boolean value that indicates whether the central is currently scanning.
     */
    isScanning: Swift.Bool
    /**
     * Returns a Boolean that indicates whether the device supports a specific set of features.
     * @paramLabel _
     */
    static supports(param1: CoreBluetooth.CBCentralManager.Feature): Swift.Bool;
    /**
     * Initializes the central manager with specified delegate, dispatch queue, and initialization options.
     */
    constructor();
    /**
     * Initializes the central manager with specified delegate, dispatch queue, and initialization options.
     * @paramLabel delegate
     * @paramLabel queue
     */
    constructor(delegate: CoreBluetooth.CBCentralManagerDelegate, queue: Dispatch.DispatchQueue);
    /**
     * Initializes the central manager with specified delegate, dispatch queue, and initialization options.
     * @paramLabel delegate
     * @paramLabel queue
     * @paramLabel options
     */
    constructor(delegate: CoreBluetooth.CBCentralManagerDelegate, queue: Dispatch.DispatchQueue, options: );
    /**
     * Returns a list of known peripherals by their identifiers.
     * @paramLabel withIdentifiers
     */
    retrievePeripherals(withIdentifiers: Foundation.UUID[]): CoreBluetooth.CBPeripheral[];
    /**
     * Returns a list of the peripherals connected to the system whose services match a given set of criteria.
     * @paramLabel withServices
     */
    retrieveConnectedPeripherals(withServices: CoreBluetooth.CBUUID[]): CoreBluetooth.CBPeripheral[];
    /**
     * Scans for peripherals that are advertising services.
     * @paramLabel withServices
     * @paramLabel options
     */
    scanForPeripherals(withServices: CoreBluetooth.CBUUID[], options: ): void;
    /**
     * Asks the central manager to stop scanning for peripherals.
     */
    stopScan(): void;
    /**
     * Establishes a local connection to a peripheral.
     * @paramLabel _
     * @paramLabel options
     */
    connect(param1: CoreBluetooth.CBPeripheral, options: ): void;
    /**
     * Cancels an active or pending local connection to a peripheral.
     * @paramLabel _
     */
    cancelPeripheralConnection(param1: CoreBluetooth.CBPeripheral): void;
    /**
     * Register for an event notification when the central manager makes a connection matching the given options.
     * @paramLabel options
     */
    registerForConnectionEvents(options: ): void;
}