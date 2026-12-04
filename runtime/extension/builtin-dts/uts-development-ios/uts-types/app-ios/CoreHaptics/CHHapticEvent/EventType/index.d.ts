import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

export namespace CHHapticEvent{
    /**
     * The types of audio and haptic event waveforms.
     */
    export class EventType{
        /**
         * Initializes an event type from a raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A brief impulse occurring at a specific point in time, like the feedback from toggling a switch.
         */
        static hapticTransient: CoreHaptics.CHHapticEvent.EventType
        /**
         * A haptic event with a looped waveform of arbitrary length.
         */
        static hapticContinuous: CoreHaptics.CHHapticEvent.EventType
        /**
         * An audio event with a looped waveform of arbitrary length.
         */
        static audioContinuous: CoreHaptics.CHHapticEvent.EventType
        /**
         * An audio event using a waveform that you supply.
         */
        static audioCustom: CoreHaptics.CHHapticEvent.EventType
    }
}