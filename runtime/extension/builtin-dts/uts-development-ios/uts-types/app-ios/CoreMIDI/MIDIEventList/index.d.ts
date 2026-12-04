export * from "./Builder"
export * from "./UnsafeSequence"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A variable-length list of MIDI event packets.
 */
export class MIDIEventList{
    constructor();
    /**
     * @paramLabel protocol
     * @paramLabel numPackets
     * @paramLabel packet
     */
    constructor(protocol: CoreMIDI.MIDIProtocolID, numPackets: Swift.UInt32, packet: (CoreMIDI.MIDIEventPacket));
    /**
     * @paramLabel pktList
     */
    static sizeInBytes(pktList: Swift.UnsafePointer<CoreMIDI.MIDIEventList>): Swift.Int;
}