export * from "./Builder"
export * from "./UnsafeSequence"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A list of MIDI events the system sends to or receives from an endpoint.
 */
export class MIDIPacketList{
    constructor();
    /**
     * @paramLabel numPackets
     * @paramLabel packet
     */
    constructor(numPackets: Swift.UInt32, packet: (CoreMIDI.MIDIPacket));
    /**
     * @paramLabel pktList
     */
    static sizeInBytes(pktList: Swift.UnsafePointer<CoreMIDI.MIDIPacketList>): Swift.Int;
}