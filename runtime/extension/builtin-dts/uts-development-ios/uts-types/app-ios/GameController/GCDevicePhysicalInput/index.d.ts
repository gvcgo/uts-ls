import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties and functions for physical devices with input elements.
 */
export interface GCDevicePhysicalInput<GCDevicePhysicalInput> extends GCDevicePhysicalInputState, NSObjectProtocol{
    /**
     * The physical device that the profile represents.
     */
    device: GameController.GCDevice
    /**
     * A block that the profile calls when an element’s value changes.
     */
    elementValueDidChangeHandler: (param0: [GameController.GCDevicePhysicalInput, GameController.GCPhysicalInputElement])=> void
    /**
     * Returns a snapshot of the physical device inputs.
     */
    capture<GCDevicePhysicalInput>(): GameController.GCDevicePhysicalInputState;
    /**
     * The block that the profile calls when Game Controller adds an input state to the queue.
     */
    inputStateAvailableHandler: (param0: (GameController.GCDevicePhysicalInput))=> void
    /**
     * The maximum number of input values that the queue stores.
     */
    inputStateQueueDepth: Swift.Int
    /**
     * Returns the next input state from the queue.
     */
    nextInputState<GCDevicePhysicalInput>(): GameController.GCDevicePhysicalInputState;
}