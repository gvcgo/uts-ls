import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as ExternalAccessory from 'ExternalAccessory';

/**
 * The object you use to identify connected accessories, and begin delivery of connection and disconnection notifications.
 */
export class EAAccessoryManager extends ObjectiveC.NSObject{
    /**
     * Returns the shared accessory manager object for the iOS-based device. 
     */
    static shared(): ExternalAccessory.EAAccessoryManager;
    /**
     * Displays an alert that allows the user to pair the device with a Bluetooth accessory.
     * @paramLabel withNameFilter
     * @paramLabel completion
     */
    showBluetoothAccessoryPicker(withNameFilter: Foundation.NSPredicate, completion: (param0: (Error))=> void): void;
    /**
     * Displays an alert that allows the user to pair the device with a Bluetooth accessory.
     * @paramLabel withNameFilter
     */
    showBluetoothAccessoryPicker(withNameFilter: Foundation.NSPredicate): void;
    /**
     * Begins the delivery of accessory-related notifications to the current application.
     */
    registerForLocalNotifications(): void;
    /**
     * Stops the delivery of accessory-related notifications to the current application.
     */
    unregisterForLocalNotifications(): void;
    /**
     * The accessory objects corresponding to the list of currently connected accessories.
     */
    connectedAccessories: ExternalAccessory.EAAccessory[]
    constructor();
}