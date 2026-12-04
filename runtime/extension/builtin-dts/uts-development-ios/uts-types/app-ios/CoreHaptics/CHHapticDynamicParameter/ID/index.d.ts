import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

export namespace CHHapticDynamicParameter{
    /**
     * The identifier that reveals the type of property associated with a dynamic parameter.
     */
    export class ID{
        /**
         * Creates a dynamic property ID from its raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A dynamic parameter to change the strength of a haptic pattern.
         */
        static hapticIntensityControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the sharpness of a haptic pattern.
         */
        static hapticSharpnessControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time when a haptic pattern's intensity begins increasing.
         */
        static hapticAttackTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time when a haptic pattern's intensity begins decreasing.
         */
        static hapticDecayTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time at which to begin fading the haptic pattern.
         */
        static hapticReleaseTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the volume or loudness of an audio signal.
         */
        static audioVolumeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the pan of an audio signal.
         */
        static audioPanControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the high-frequency content of an audio signal.
         */
        static audioBrightnessControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the pitch of an audio signal. 
         */
        static audioPitchControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time when an audio signal's amplitude begins increasing.
         */
        static audioAttackTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time when an audio signal's amplitude begins decreasing.
         */
        static audioDecayTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
        /**
         * A dynamic parameter to change the time when an audio signal begins fading.
         */
        static audioReleaseTimeControl: CoreHaptics.CHHapticDynamicParameter.ID
    }
}