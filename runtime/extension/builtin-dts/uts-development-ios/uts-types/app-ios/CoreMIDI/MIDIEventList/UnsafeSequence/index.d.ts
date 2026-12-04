export * from "./Iterator"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export namespace MIDIEventList{
    export class UnsafeSequence{
        makeIterator(): CoreMIDI.MIDIEventList.UnsafeSequence.Iterator;
        count: Swift.Int
    }
}