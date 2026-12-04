import * as ExternalAccessory from 'ExternalAccessory';

/**
 * A protocol that defines an optional method for receiving notifications when the associated accessory object is disconnected.
 */
export interface EAAccessoryDelegate<EAAccessoryDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the specified accessory was disconnected from the device.
     * @paramLabel _
     */
    accessoryDidDisconnect<EAAccessoryDelegate>(param1: ExternalAccessory.EAAccessory): void;
}