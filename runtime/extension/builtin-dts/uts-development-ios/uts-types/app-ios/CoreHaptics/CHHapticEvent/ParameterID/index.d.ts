import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

export namespace CHHapticEvent{
    /**
     * An identifier for an event parameter.
     */
    export class ParameterID{
        /**
         * Creates the identifier of a haptic event parameter with the specified string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The strength of a haptic event.
         */
        static hapticIntensity: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The feel of a haptic event.
         */
        static hapticSharpness: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The time at which a haptic pattern’s intensity begins increasing.
         */
        static attackTime: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The time at which a haptic pattern’s intensity begins decreasing.
         */
        static decayTime: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The time at which to begin fading the haptic pattern.
         */
        static releaseTime: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * A Boolean value that indicates whether to sustain a haptic event for its specified duration.
         */
        static sustained: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The volume of an audio event.
         */
        static audioVolume: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The pitch of an audio event.
         */
        static audioPitch: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The stereo panning of an audio event.
         */
        static audioPan: CoreHaptics.CHHapticEvent.ParameterID
        /**
         * The high-frequency content of an audio event.
         */
        static audioBrightness: CoreHaptics.CHHapticEvent.ParameterID
    }
}