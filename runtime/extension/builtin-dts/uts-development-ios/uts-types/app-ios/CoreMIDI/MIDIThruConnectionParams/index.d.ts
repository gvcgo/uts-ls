import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A set of MIDI routings and transformations.
 */
export class MIDIThruConnectionParams{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel numSources
     * @paramLabel sources
     * @paramLabel numDestinations
     * @paramLabel destinations
     * @paramLabel channelMap
     * @paramLabel lowVelocity
     * @paramLabel highVelocity
     * @paramLabel lowNote
     * @paramLabel highNote
     * @paramLabel noteNumber
     * @paramLabel velocity
     * @paramLabel keyPressure
     * @paramLabel channelPressure
     * @paramLabel programChange
     * @paramLabel pitchBend
     * @paramLabel filterOutSysEx
     * @paramLabel filterOutMTC
     * @paramLabel filterOutBeatClock
     * @paramLabel filterOutTuneRequest
     * @paramLabel reserved2
     * @paramLabel filterOutAllControls
     * @paramLabel numControlTransforms
     * @paramLabel numMaps
     * @paramLabel reserved3
     */
    constructor(version: Swift.UInt32, numSources: Swift.UInt32, sources: [CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint], numDestinations: Swift.UInt32, destinations: [CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint, CoreMIDI.MIDIThruConnectionEndpoint], channelMap: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8], lowVelocity: Swift.UInt8, highVelocity: Swift.UInt8, lowNote: Swift.UInt8, highNote: Swift.UInt8, noteNumber: CoreMIDI.MIDITransform, velocity: CoreMIDI.MIDITransform, keyPressure: CoreMIDI.MIDITransform, channelPressure: CoreMIDI.MIDITransform, programChange: CoreMIDI.MIDITransform, pitchBend: CoreMIDI.MIDITransform, filterOutSysEx: Swift.UInt8, filterOutMTC: Swift.UInt8, filterOutBeatClock: Swift.UInt8, filterOutTuneRequest: Swift.UInt8, reserved2: [Swift.UInt8, Swift.UInt8, Swift.UInt8], filterOutAllControls: Swift.UInt8, numControlTransforms: Swift.UInt16, numMaps: Swift.UInt16, reserved3: [Swift.UInt16, Swift.UInt16, Swift.UInt16, Swift.UInt16]);
}