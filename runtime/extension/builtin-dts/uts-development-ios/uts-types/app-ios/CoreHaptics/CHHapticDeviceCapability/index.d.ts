import * as CoreHaptics from 'CoreHaptics';
import * as Swift from 'Swift';

/**
 * A protocol that defines haptics and audio capabilities of a device.
 */
export interface CHHapticDeviceCapability<CHHapticDeviceCapability>{
    /**
     * A Boolean value that indicates whether the device supports haptic event playback.
     */
    supportsHaptics: Swift.Bool
    /**
     * A Boolean value that indicates whether the device supports audio event playback.
     */
    supportsAudio: Swift.Bool
    /**
     * Requests the haptic device’s attributes for a dynamic parameter.
     * @paramLabel forEventParameter
     * @paramLabel eventType
     */
    attributes<CHHapticDeviceCapability>(forEventParameter: CoreHaptics.CHHapticEvent.ParameterID, eventType: CoreHaptics.CHHapticEvent.EventType): CoreHaptics.CHHapticParameterAttributes;
    /**
     * Requests the haptic device’s attributes for a dynamic parameter.
     * @paramLabel forDynamicParameter
     */
    attributes<CHHapticDeviceCapability>(forDynamicParameter: CoreHaptics.CHHapticDynamicParameter.ID): CoreHaptics.CHHapticParameterAttributes;
}