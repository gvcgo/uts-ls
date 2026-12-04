import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUMIDIEventList{
    constructor();
    /**
     * @paramLabel next
     * @paramLabel eventSampleTime
     * @paramLabel eventType
     * @paramLabel reserved
     * @paramLabel cable
     * @paramLabel eventList
     */
    constructor(next: Swift.UnsafeMutablePointer<AudioToolbox.AURenderEvent>, eventSampleTime: Swift.Int64, eventType: AudioToolbox.AURenderEventType, reserved: Swift.UInt8, cable: Swift.UInt8, eventList: CoreMIDI.MIDIEventList);
}