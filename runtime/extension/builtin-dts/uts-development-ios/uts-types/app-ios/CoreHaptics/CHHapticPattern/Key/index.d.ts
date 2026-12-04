import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

export namespace CHHapticPattern{
    /**
     * Constants that define the keys you use to create a haptic pattern dictionary.
     */
    export class Key{
        /**
         * Creates a pattern key with a string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key that identifies rhe version number of a haptic pattern dictionary.
         */
        static version: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the beginning of a haptic pattern definition.
         */
        static pattern: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the beginning of a haptic event definition.
         */
        static event: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the type of event.
         */
        static eventType: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the relative time for an event or parameter, in seconds.
         */
        static time: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the duration of an event.
         */
        static eventDuration: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the path to the local file that contains the audio waveform.
         */
        static eventWaveformPath: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the beginning of an array of fixed parameter definitions.
         */
        static eventParameters: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies whether audio file playback fades in and out using an envelope.
         */
        static eventWaveformUseVolumeEnvelope: CoreHaptics.CHHapticPattern.Key
        /**
         * A key for a Boolean value that indicates whether to loop custom audio events.
         */
        static eventWaveformLoopEnabled: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the beginning of a parameter definition.
         */
        static parameter: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the parameter ID.
         */
        static parameterID: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the value of a parameter.
         */
        static parameterValue: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the beginning of a parameter curve definition.
         */
        static parameterCurve: CoreHaptics.CHHapticPattern.Key
        /**
         * A key that identifies the control points of a parameter curve.
         */
        static parameterCurveControlPoints: CoreHaptics.CHHapticPattern.Key
    }
}