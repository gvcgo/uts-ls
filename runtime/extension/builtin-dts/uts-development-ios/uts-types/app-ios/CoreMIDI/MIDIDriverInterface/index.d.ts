import * as Darwin from 'Darwin';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * The interface to a MIDI driver.
 */
export class MIDIDriverInterface{
    /**
     * @paramLabel _reserved
     * @paramLabel QueryInterface
     * @paramLabel AddRef
     * @paramLabel Release
     * @paramLabel FindDevices
     * @paramLabel Start
     * @paramLabel Stop
     * @paramLabel Configure
     * @paramLabel Send
     * @paramLabel EnableSource
     * @paramLabel Flush
     * @paramLabel Monitor
     * @paramLabel SendPackets
     * @paramLabel MonitorEvents
     */
    constructor(_reserved: Swift.UnsafeMutableRawPointer, QueryInterface: (param0: [Swift.UnsafeMutableRawPointer, CoreFoundation.CFUUIDBytes, Swift.UnsafeMutablePointer])=> Swift.Int32, AddRef: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.UInt32, Release: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.UInt32, FindDevices: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32])=> Swift.Int32, Start: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32])=> Swift.Int32, Stop: (param0: (Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>))=> Swift.Int32, Configure: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32])=> Swift.Int32, Send: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UnsafePointer<CoreMIDI.MIDIPacketList>, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, EnableSource: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32, Darwin.DarwinBoolean])=> Swift.Int32, Flush: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, Monitor: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32, Swift.UnsafePointer<CoreMIDI.MIDIPacketList>])=> Swift.Int32, SendPackets: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UnsafePointer<CoreMIDI.MIDIEventList>, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, MonitorEvents: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, Swift.UInt32, Swift.UnsafePointer<CoreMIDI.MIDIEventList>])=> Swift.Int32);
}