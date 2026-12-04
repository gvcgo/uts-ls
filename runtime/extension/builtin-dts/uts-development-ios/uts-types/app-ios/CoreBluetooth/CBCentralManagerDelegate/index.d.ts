import * as Foundation from 'Foundation';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A protocol that provides updates for the discovery and management of peripheral devices.
 */
export interface CBCentralManagerDelegate<CBCentralManagerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the central manager’s state updated.
     * @paramLabel _
     */
    centralManagerDidUpdateState<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel willRestoreState
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, willRestoreState: ): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel didDiscover
     * @paramLabel advertisementData
     * @paramLabel rssi
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, didDiscover: CoreBluetooth.CBPeripheral, advertisementData: , rssi: Foundation.NSNumber): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel didConnect
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, didConnect: CoreBluetooth.CBPeripheral): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel didFailToConnect
     * @paramLabel error
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, didFailToConnect: CoreBluetooth.CBPeripheral, error: Error): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel didDisconnectPeripheral
     * @paramLabel error
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, didDisconnectPeripheral: CoreBluetooth.CBPeripheral, error: Error): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel connectionEventDidOccur
     * @paramLabel for
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, connectionEventDidOccur: CoreBluetooth.CBConnectionEvent, _for: CoreBluetooth.CBPeripheral): void;
    /**
     * Tells the delegate the authorization status changed for a ANCS-requiring connected peripheral.
     * @paramLabel _
     * @paramLabel didUpdateANCSAuthorizationFor
     */
    centralManager<CBCentralManagerDelegate>(param1: CoreBluetooth.CBCentralManager, didUpdateANCSAuthorizationFor: CoreBluetooth.CBPeripheral): void;
}