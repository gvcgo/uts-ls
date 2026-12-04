import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties for physical devices with elements.
 */
export interface GCDevicePhysicalInputState<GCDevicePhysicalInputState> extends NSObjectProtocol{
    /**
     * The physical device that this profile represents.
     */
    device: GameController.GCDevice
    /**
     * The time of the most recent event.
     */
    lastEventTimestamp: Swift.Double
    /**
     * The time in seconds between the last event and the current time.
     */
    lastEventLatency: Swift.Double
    /**
     * The device’s elements as key-value pairs for lookup by name.
     */
    elements: GameController.GCPhysicalInputElementCollection<GameController.GCPhysicalInputElement>
    /**
     * The device’s buttons as key-value pairs for lookup by name.
     */
    buttons: GameController.GCPhysicalInputElementCollection<GameController.GCButtonElement>
    /**
     * The device’s axes as key-value pairs for lookup by name.
     */
    axes: GameController.GCPhysicalInputElementCollection<GameController.GCAxisElement>
    /**
     * The device’s switches as key-value pairs for lookup by name.
     */
    switches: GameController.GCPhysicalInputElementCollection<GameController.GCSwitchElement>
    /**
     * The device’s directional pads as key-value pairs for lookup by name.
     */
    dpads: GameController.GCPhysicalInputElementCollection<GameController.GCDirectionPadElement>
}