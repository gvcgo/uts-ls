import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * A structure that defines the available input and output port types.
     */
    export class Port{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A line-level input from the dock connector.
         */
        static lineIn: AVFAudio.AVAudioSession.Port
        /**
         * An input from a device’s built-in microphone.
         */
        static builtInMic: AVFAudio.AVAudioSession.Port
        /**
         * An input from a wired headset’s built-in microphone.
         */
        static headsetMic: AVFAudio.AVAudioSession.Port
        /**
         * A line-level output to the dock connector.
         */
        static lineOut: AVFAudio.AVAudioSession.Port
        /**
         * An output to wired headphones.
         */
        static headphones: AVFAudio.AVAudioSession.Port
        /**
         * An output to a Bluetooth A2DP device.
         */
        static bluetoothA2DP: AVFAudio.AVAudioSession.Port
        /**
         * An output to the speaker you hold to your ear when you’re on a phone call.
         */
        static builtInReceiver: AVFAudio.AVAudioSession.Port
        /**
         * An output to the device’s built-in speaker.
         */
        static builtInSpeaker: AVFAudio.AVAudioSession.Port
        /**
         * An output to a High-Definition Multimedia Interface (HDMI) device.
         */
        static HDMI: AVFAudio.AVAudioSession.Port
        /**
         * An output to an AirPlay device.
         */
        static airPlay: AVFAudio.AVAudioSession.Port
        /**
         * An output to a Bluetooth Low Energy (LE) device.
         */
        static bluetoothLE: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a Bluetooth Hands-Free Profile device.
         */
        static bluetoothHFP: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a Universal Serial Bus (USB) device.
         */
        static usbAudio: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection through Car Audio.
         */
        static carAudio: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection that doesn’t correspond to physical audio hardware.
         */
        static virtual: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a Peripheral Component Interconnect (PCI) device.
         */
        static PCI: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a FireWire device.
         */
        static fireWire: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a DisplayPort device.
         */
        static displayPort: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to an Audio Video Bridging (AVB) device.
         */
        static AVB: AVFAudio.AVAudioSession.Port
        /**
         * An I/O connection to a Thunderbolt device.
         */
        static thunderbolt: AVFAudio.AVAudioSession.Port
    }
}