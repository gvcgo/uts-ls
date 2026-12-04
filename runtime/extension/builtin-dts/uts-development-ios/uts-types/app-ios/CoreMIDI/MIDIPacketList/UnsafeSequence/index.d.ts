export * from "./Iterator"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIPacketList{
    export class UnsafeSequence{
        makeIterator(): CoreMIDI.MIDIPacketList.UnsafeSequence.Iterator;
        count: Swift.Int
    }
}