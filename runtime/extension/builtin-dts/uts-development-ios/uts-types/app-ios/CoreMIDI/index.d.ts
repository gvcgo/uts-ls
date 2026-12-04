export * from "./UnsafeMutableMIDIPacketListPointer"
export * from "./UnsafeMutableMIDIPacketPointer"
export * from "./UnsafeMutableMIDIEventListPointer"
export * from "./UnsafeMutableMIDIEventPacketPointer"
export * from "./MIDIValueMap"
export * from "./MIDIUtilityStatus"
export * from "./MIDIUniversalMessage"
export * from "./MIDITransformType"
export * from "./MIDITransformControlType"
export * from "./MIDITransform"
export * from "./MIDIThruConnectionParams"
export * from "./MIDIThruConnectionEndpoint"
export * from "./MIDISystemStatus"
export * from "./MIDISysexSendRequest"
export * from "./MIDISysExStatus"
export * from "./MIDIProtocolID"
export * from "./MIDIProgramChangeOptions"
export * from "./MIDIPerNoteManagementOptions"
export * from "./MIDIPacketList"
export * from "./MIDIPacket"
export * from "./MIDIObjectType"
export * from "./MIDIObjectPropertyChangeNotification"
export * from "./MIDIObjectAddRemoveNotification"
export * from "./MIDINotificationMessageID"
export * from "./MIDINotification"
export * from "./MIDINoteAttribute"
export * from "./MIDINetworkSession"
export * from "./MIDINetworkHost"
export * from "./MIDINetworkConnectionPolicy"
export * from "./MIDINetworkConnection"
export * from "./MIDIMessage_96"
export * from "./MIDIMessage_64"
export * from "./MIDIMessage_128"
export * from "./MIDIMessageType"
export * from "./MIDIIOErrorNotification"
export * from "./MIDIEventPacket"
export * from "./MIDIEventList"
export * from "./MIDIDriverInterface"
export * from "./MIDIControlTransform"
export * from "./MIDICVStatus"
export * from "./MIDICISession"
export * from "./MIDICIResponder"
export * from "./MIDICIProfileState"
export * from "./MIDICIProfileResponderDelegate"
export * from "./MIDICIProfile"
export * from "./MIDICIDiscoveryManager"
export * from "./MIDICIDiscoveredNode"
export * from "./MIDICIDeviceInfo"
export * from "./MIDICIDeviceIdentification"

import * as CoreFoundation from 'CoreFoundation';
import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPChannelVoiceMessage(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPControlChange(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPNoteOff(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPNoteOn(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPPitchBend(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPSysEx(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt8, param6: Swift.UInt8, param7: Swift.UInt8, param8: Swift.UInt8, param9: Swift.UInt8): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPSysExArray(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI1UPSystemCommon(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2AssignableControl(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2AssignablePNC(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2ChannelPressure(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2ChannelVoiceMessage(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt16, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2ControlChange(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2NoteOff(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt16, param6: Swift.UInt16): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2NoteOn(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt16, param6: Swift.UInt16): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2PerNoteManagment(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.Bool, param5: Swift.Bool): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2PerNotePitchBend(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2PitchBend(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2PolyPressure(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2ProgramChange(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.Bool, param4: Swift.UInt8, param5: Swift.UInt8, param6: Swift.UInt8): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2RegisteredControl(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2RegisteredPNC(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2RelAssignableControl(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDI2RelRegisteredControl(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt32): CoreMIDI.MIDIMessage_64;
export function MIDIBluetoothDriverActivateAllConnections(): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIBluetoothDriverDisconnect(param1: CoreFoundation.CFString): Swift.Int32;
export var MIDIChannelsWholePort: Swift.UInt8
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIClientCreate(param1: CoreFoundation.CFString, param2: (param0: [Swift.UnsafePointer<CoreMIDI.MIDINotification>, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIClientCreateWithBlock(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.UInt32>, param3: (param0: (Swift.UnsafePointer<CoreMIDI.MIDINotification>))=> void): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIClientDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDestinationCreate(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIPacketList>, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> void, param4: Swift.UnsafeMutableRawPointer, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDestinationCreateWithBlock(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIPacketList>, Swift.UnsafeMutableRawPointer])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDestinationCreateWithProtocol(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreMIDI.MIDIProtocolID, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIEventList>, Swift.UnsafeMutableRawPointer])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceAddEntity(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.Bool, param4: Swift.Int, param5: Swift.Int, param6: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceCreate(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIDeviceDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceGetEntity(param1: Swift.UInt32, param2: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 */
export function MIDIDeviceGetNumberOfEntities(param1: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceListAddDevice(param1: Swift.UInt32, param2: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIDeviceListDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceListGetDevice(param1: Swift.UInt32, param2: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 */
export function MIDIDeviceListGetNumberOfDevices(param1: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceNewEntity(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreMIDI.MIDIProtocolID, param4: Swift.Bool, param5: Swift.Int, param6: Swift.Int, param7: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIDeviceRemoveEntity(param1: Swift.UInt32, param2: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIEndpointDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEndpointGetEntity(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEndpointGetRefCons(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutableRawPointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutableRawPointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEndpointSetRefCons(param1: Swift.UInt32, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEntityAddOrRemoveEndpoints(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEntityGetDestination(param1: Swift.UInt32, param2: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEntityGetDevice(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIEntityGetNumberOfDestinations(param1: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 */
export function MIDIEntityGetNumberOfSources(param1: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEntityGetSource(param1: Swift.UInt32, param2: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEventListAdd(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventList>, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>, param4: Swift.UInt64, param5: Swift.Int, param6: Swift.UnsafePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEventListForEachEvent(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: CoreMIDI.MIDIEventVisitor, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIEventListInit(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventList>, param2: CoreMIDI.MIDIProtocolID): Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>;
/**
 * @paramLabel _
 */
export function MIDIEventPacketNext(param1: Swift.UnsafePointer<CoreMIDI.MIDIEventPacket>): Swift.UnsafeMutablePointer<CoreMIDI.MIDIEventPacket>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIExternalDeviceCreate(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIFlushOutput(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIGetDestination(param1: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 */
export function MIDIGetDevice(param1: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 */
export function MIDIGetDriverDeviceList(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UInt32;
export function MIDIGetDriverIORunLoop(): Swift.Unmanaged<CoreFoundation.CFRunLoop>;
/**
 * @paramLabel _
 */
export function MIDIGetExternalDevice(param1: Swift.Int): Swift.UInt32;
export function MIDIGetNumberOfDestinations(): Swift.Int;
export function MIDIGetNumberOfDevices(): Swift.Int;
export function MIDIGetNumberOfExternalDevices(): Swift.Int;
export function MIDIGetNumberOfSources(): Swift.Int;
/**
 * @paramLabel _
 */
export function MIDIGetSource(param1: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIInputPortCreate(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIPacketList>, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer])=> void, param4: Swift.UnsafeMutableRawPointer, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIInputPortCreateWithBlock(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIPacketList>, Swift.UnsafeMutableRawPointer])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIInputPortCreateWithProtocol(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreMIDI.MIDIProtocolID, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: (param0: [Swift.UnsafePointer<CoreMIDI.MIDIEventList>, Swift.UnsafeMutableRawPointer])=> void): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIMessageTypeForUPWord(param1: Swift.UInt32): CoreMIDI.MIDIMessageType;
export var MIDINetworkBonjourServiceType: Swift.String
export var MIDINetworkNotificationContactsDidChange: Swift.String
export var MIDINetworkNotificationSessionDidChange: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectFindByUniqueID(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UInt32>, param3: Swift.UnsafeMutablePointer<CoreMIDI.MIDIObjectType>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectGetDataProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectGetDictionaryProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectGetIntegerProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectGetProperties(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer, param3: Swift.Bool): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectGetStringProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectRemoveProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectSetDataProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreFoundation.CFData): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectSetDictionaryProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreFoundation.CFDictionary): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectSetIntegerProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIObjectSetStringProperty(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIOutputPortCreate(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIPacketListAdd(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacketList>, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>, param4: Swift.UInt64, param5: Swift.Int, param6: Swift.UnsafePointer<Swift.UInt8>): Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>;
/**
 * @paramLabel _
 */
export function MIDIPacketListInit(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacketList>): Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>;
/**
 * @paramLabel _
 */
export function MIDIPacketNext(param1: Swift.UnsafePointer<CoreMIDI.MIDIPacket>): Swift.UnsafeMutablePointer<CoreMIDI.MIDIPacket>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIPortConnectSource(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIPortDisconnectSource(param1: Swift.UInt32, param2: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIPortDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIReceived(param1: Swift.UInt32, param2: Swift.UnsafePointer<CoreMIDI.MIDIPacketList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIReceivedEventList(param1: Swift.UInt32, param2: Swift.UnsafePointer<CoreMIDI.MIDIEventList>): Swift.Int32;
export function MIDIRestart(): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDISend(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreMIDI.MIDIPacketList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDISendEventList(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreMIDI.MIDIEventList>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDISendSysex(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDISysexSendRequest>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDISetupAddDevice(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDISetupAddExternalDevice(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDISetupRemoveDevice(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDISetupRemoveExternalDevice(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDISourceCreate(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDISourceCreateWithProtocol(param1: Swift.UInt32, param2: CoreFoundation.CFString, param3: CoreMIDI.MIDIProtocolID, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIThruConnectionCreate(param1: CoreFoundation.CFString, param2: CoreFoundation.CFData, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIThruConnectionDispose(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIThruConnectionFind(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.Unmanaged>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIThruConnectionGetParams(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.Unmanaged>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MIDIThruConnectionParamsInitialize(param1: Swift.UnsafeMutablePointer<CoreMIDI.MIDIThruConnectionParams>): void;
/**
 * @paramLabel _
 */
export function MIDIThruConnectionParamsSize(param1: Swift.UnsafePointer<CoreMIDI.MIDIThruConnectionParams>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MIDIThruConnectionSetParams(param1: Swift.UInt32, param2: CoreFoundation.CFData): Swift.Int32;
export var kMIDI1UPMaxSysexSize: Swift.UInt8
export var kMIDIIDNotUnique: Swift.Int32
export var kMIDIInvalidClient: Swift.Int32
export var kMIDIInvalidPort: Swift.Int32
export var kMIDIInvalidUniqueID: Swift.Int32
export var kMIDIMessageSendErr: Swift.Int32
export var kMIDINoConnection: Swift.Int32
export var kMIDINoCurrentSetup: Swift.Int32
export var kMIDINotPermitted: Swift.Int32
export var kMIDIObjectNotFound: Swift.Int32
export var kMIDIObjectType_ExternalMask: CoreMIDI.MIDIObjectType
export var kMIDIPropertyAdvanceScheduleTimeMuSec: CoreFoundation.CFString
export var kMIDIPropertyCanRoute: CoreFoundation.CFString
export var kMIDIPropertyConnectionUniqueID: CoreFoundation.CFString
export var kMIDIPropertyDeviceID: CoreFoundation.CFString
export var kMIDIPropertyDisplayName: CoreFoundation.CFString
export var kMIDIPropertyDriverDeviceEditorApp: CoreFoundation.CFString
export var kMIDIPropertyDriverOwner: CoreFoundation.CFString
export var kMIDIPropertyDriverVersion: CoreFoundation.CFString
export var kMIDIPropertyImage: CoreFoundation.CFString
export var kMIDIPropertyIsBroadcast: CoreFoundation.CFString
export var kMIDIPropertyIsDrumMachine: CoreFoundation.CFString
export var kMIDIPropertyIsEffectUnit: CoreFoundation.CFString
export var kMIDIPropertyIsEmbeddedEntity: CoreFoundation.CFString
export var kMIDIPropertyIsMixer: CoreFoundation.CFString
export var kMIDIPropertyIsSampler: CoreFoundation.CFString
export var kMIDIPropertyManufacturer: CoreFoundation.CFString
export var kMIDIPropertyMaxReceiveChannels: CoreFoundation.CFString
export var kMIDIPropertyMaxSysExSpeed: CoreFoundation.CFString
export var kMIDIPropertyMaxTransmitChannels: CoreFoundation.CFString
export var kMIDIPropertyModel: CoreFoundation.CFString
export var kMIDIPropertyName: CoreFoundation.CFString
export var kMIDIPropertyNameConfiguration: CoreFoundation.CFString
export var kMIDIPropertyNameConfigurationDictionary: CoreFoundation.CFString
export var kMIDIPropertyOffline: CoreFoundation.CFString
export var kMIDIPropertyPanDisruptsStereo: CoreFoundation.CFString
export var kMIDIPropertyPrivate: CoreFoundation.CFString
export var kMIDIPropertyProtocolID: CoreFoundation.CFString
export var kMIDIPropertyReceiveChannels: CoreFoundation.CFString
export var kMIDIPropertyReceivesBankSelectLSB: CoreFoundation.CFString
export var kMIDIPropertyReceivesBankSelectMSB: CoreFoundation.CFString
export var kMIDIPropertyReceivesClock: CoreFoundation.CFString
export var kMIDIPropertyReceivesMTC: CoreFoundation.CFString
export var kMIDIPropertyReceivesNotes: CoreFoundation.CFString
export var kMIDIPropertyReceivesProgramChanges: CoreFoundation.CFString
export var kMIDIPropertySingleRealtimeEntity: CoreFoundation.CFString
export var kMIDIPropertySupportsGeneralMIDI: CoreFoundation.CFString
export var kMIDIPropertySupportsMMC: CoreFoundation.CFString
export var kMIDIPropertySupportsShowControl: CoreFoundation.CFString
export var kMIDIPropertyTransmitChannels: CoreFoundation.CFString
export var kMIDIPropertyTransmitsBankSelectLSB: CoreFoundation.CFString
export var kMIDIPropertyTransmitsBankSelectMSB: CoreFoundation.CFString
export var kMIDIPropertyTransmitsClock: CoreFoundation.CFString
export var kMIDIPropertyTransmitsMTC: CoreFoundation.CFString
export var kMIDIPropertyTransmitsNotes: CoreFoundation.CFString
export var kMIDIPropertyTransmitsProgramChanges: CoreFoundation.CFString
export var kMIDIPropertyUniqueID: CoreFoundation.CFString
export var kMIDIServerStartErr: Swift.Int32
export var kMIDISetupFormatErr: Swift.Int32
export var kMIDIThruConnection_MaxEndpoints: Swift.Int
export var kMIDIUnknownEndpoint: Swift.Int32
export var kMIDIUnknownError: Swift.Int32
export var kMIDIUnknownProperty: Swift.Int32
export var kMIDIWrongEndpointType: Swift.Int32
export var kMIDIWrongPropertyType: Swift.Int32
export var kMIDIWrongThread: Swift.Int32
export var kMIDINoteAttributeNone: Swift.Int
export var kMIDINoteAttributeManufacturerSpecific: Swift.Int
export var kMIDINoteAttributeProfileSpecific: Swift.Int
export var kMIDINoteAttributePitch: Swift.Int