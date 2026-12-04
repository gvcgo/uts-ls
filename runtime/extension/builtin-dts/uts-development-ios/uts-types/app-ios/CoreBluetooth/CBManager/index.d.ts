import * as ObjectiveC from 'ObjectiveC';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * The abstract base class that manages central and peripheral objects.
 */
export class CBManager extends ObjectiveC.NSObject{
    /**
     * The current state of the manager.
     */
    state: CoreBluetooth.CBManagerState
    /**
     * The current authorization status for using Bluetooth.
     */
    authorization: CoreBluetooth.CBManagerAuthorization
    /**
     * The current authorization status for using Bluetooth.
     */
    static authorization: CoreBluetooth.CBManagerAuthorization
}