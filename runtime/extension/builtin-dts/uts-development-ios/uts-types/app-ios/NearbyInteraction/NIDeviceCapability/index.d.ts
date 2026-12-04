import * as Swift from 'Swift';

/**
 * An interface that adds Boolean values that indicate interaction-session feature support.
 */
export interface NIDeviceCapability<NIDeviceCapability>{
    /**
     * A Boolean value that indicates whether the device produces precise distance measurements to nearby objects.
     */
    supportsPreciseDistanceMeasurement: Swift.Bool
    /**
     * A Boolean value that indicates whether the device produces instantaneous direction measurements to nearby objects.
     */
    supportsDirectionMeasurement: Swift.Bool
    /**
     * A Boolean value that indicates whether the device can leverage ARKit to improve interaction.
     */
    supportsCameraAssistance: Swift.Bool
}