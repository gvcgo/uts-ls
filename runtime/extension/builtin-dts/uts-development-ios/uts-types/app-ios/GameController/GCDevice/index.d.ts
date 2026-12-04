import * as GameController from 'GameController';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';

/**
 * A protocol that defines a common interface for game input devices.
 */
export interface GCDevice<GCDevice> extends NSObjectProtocol{
    /**
     * The dispatch queue that the framework uses to call element value change handlers.
     */
    handlerQueue: Dispatch.DispatchQueue
    /**
     * The manufacturer-provided name for the device, or the user’s name for the device.
     */
    vendorName: Swift.String
    /**
     * The product category that identifies the type of controller.
     */
    productCategory: Swift.String
    /**
     * The device’s physical input profile, such as a controller’s extended gamepad.
     */
    physicalInputProfile: GameController.GCPhysicalInputProfile
}