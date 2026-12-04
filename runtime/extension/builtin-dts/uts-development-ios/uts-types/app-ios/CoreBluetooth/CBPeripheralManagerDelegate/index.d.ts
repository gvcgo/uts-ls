import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A protocol that provides updates for local peripheral state and interactions with remote central devices.
 */
export interface CBPeripheralManagerDelegate<CBPeripheralManagerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the peripheral manager’s state updated.
     * @paramLabel _
     */
    peripheralManagerDidUpdateState<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel willRestoreState
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, willRestoreState: ): void;
    /**
     * Tells the delegate the peripheral manager started advertising the local peripheral device’s data.
     * @paramLabel _
     * @paramLabel error
     */
    peripheralManagerDidStartAdvertising<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, error: Error): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel error
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didAdd: CoreBluetooth.CBService, error: Error): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel central
     * @paramLabel didSubscribeTo
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, central: CoreBluetooth.CBCentral, didSubscribeTo: CoreBluetooth.CBCharacteristic): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel central
     * @paramLabel didUnsubscribeFrom
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, central: CoreBluetooth.CBCentral, didUnsubscribeFrom: CoreBluetooth.CBCharacteristic): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didReceiveRead
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didReceiveRead: CoreBluetooth.CBATTRequest): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didReceiveWrite
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didReceiveWrite: CoreBluetooth.CBATTRequest[]): void;
    /**
     * Tells the delegate that a local peripheral device is ready to send characteristic value updates.
     * @paramLabel toUpdateSubscribers
     */
    peripheralManagerIsReady<CBPeripheralManagerDelegate>(toUpdateSubscribers: CoreBluetooth.CBPeripheralManager): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didPublishL2CAPChannel
     * @paramLabel error
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didPublishL2CAPChannel: Swift.UInt16, error: Error): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didUnpublishL2CAPChannel
     * @paramLabel error
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didUnpublishL2CAPChannel: Swift.UInt16, error: Error): void;
    /**
     * Tells the delegate that the peripheral manager opened an L2CAP channel.
     * @paramLabel _
     * @paramLabel didOpen
     * @paramLabel error
     */
    peripheralManager<CBPeripheralManagerDelegate>(param1: CoreBluetooth.CBPeripheralManager, didOpen: CoreBluetooth.CBL2CAPChannel, error: Error): void;
}