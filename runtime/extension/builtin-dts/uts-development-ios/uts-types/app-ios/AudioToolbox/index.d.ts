export * from "./ScheduledAudioSlice"
export * from "./ScheduledAudioFileRegion"
export * from "./ParameterEvent"
export * from "./NoteParamsControlValue"
export * from "./MusicTrackLoopInfo"
export * from "./MusicSequenceType"
export * from "./MusicSequenceLoadFlags"
export * from "./MusicSequenceFileTypeID"
export * from "./MusicSequenceFileFlags"
export * from "./MusicEventUserData"
export * from "./MusicDeviceStdNoteParams"
export * from "./MusicDeviceNoteParams"
export * from "./MixerDistanceParams"
export * from "./MIDIRawData"
export * from "./MIDINoteMessage"
export * from "./MIDIMetaEvent"
export * from "./MIDIChannelMessage"
export * from "./HostCallbackInfo"
export * from "./ExtendedTempoEvent"
export * from "./ExtendedNoteOnEvent"
export * from "./ExtendedAudioFormatInfo"
export * from "./CAF_UUID_ChunkHeader"
export * from "./CAF_SMPTE_Time"
export * from "./CAFUMIDChunk"
export * from "./CAFStrings"
export * from "./CAFStringID"
export * from "./CAFRegionFlags"
export * from "./CAFRegionChunk"
export * from "./CAFRegion"
export * from "./CAFPositionPeak"
export * from "./CAFPeakChunk"
export * from "./CAFPacketTableHeader"
export * from "./CAFOverviewSample"
export * from "./CAFOverviewChunk"
export * from "./CAFMarkerChunk"
export * from "./CAFMarker"
export * from "./CAFInstrumentChunk"
export * from "./CAFInfoStrings"
export * from "./CAFFormatFlags"
export * from "./CAFFileHeader"
export * from "./CAFDataChunk"
export * from "./CAFChunkHeader"
export * from "./CAFAudioFormatListItem"
export * from "./CAFAudioDescription"
export * from "./CABarBeatTime"
export * from "./AudioUnitRenderActionFlags"
export * from "./AudioUnitRemoteControlEvent"
export * from "./AudioUnitProperty"
export * from "./AudioUnitParameterValueFromString"
export * from "./AudioUnitParameterUnit"
export * from "./AudioUnitParameterStringFromValue"
export * from "./AudioUnitParameterOptions"
export * from "./AudioUnitParameterNameInfo"
export * from "./AudioUnitParameterInfo"
export * from "./AudioUnitParameterHistoryInfo"
export * from "./AudioUnitParameterEvent"
export * from "./AudioUnitParameter"
export * from "./AudioUnitNodeConnection"
export * from "./AudioUnitMeterClipping"
export * from "./AudioUnitFrequencyResponseBin"
export * from "./AudioUnitExternalBuffer"
export * from "./AudioUnitEventType"
export * from "./AudioUnitEvent"
export * from "./AudioUnitConnection"
export * from "./AudioSettingsFlags"
export * from "./AudioQueueProcessingTapFlags"
export * from "./AudioQueueParameterEvent"
export * from "./AudioQueueLevelMeterState"
export * from "./AudioQueueChannelAssignment"
export * from "./AudioQueueBuffer"
export * from "./AudioPanningMode"
export * from "./AudioPanningInfo"
export * from "./AudioPacketRollDistanceTranslation"
export * from "./AudioPacketRangeByteCountTranslation"
export * from "./AudioPacketDependencyInfoTranslation"
export * from "./AudioOutputUnitStartAtTimeParams"
export * from "./AudioOutputUnitMIDICallbacks"
export * from "./AudioIndependentPacketTranslation"
export * from "./AudioFramePacketTranslation"
export * from "./AudioFormatInfo"
export * from "./AudioFile_SMPTE_Time"
export * from "./AudioFileTypeAndFormatID"
export * from "./AudioFileStreamSeekFlags"
export * from "./AudioFileStreamPropertyFlags"
export * from "./AudioFileStreamParseFlags"
export * from "./AudioFileRegionList"
export * from "./AudioFileRegionFlags"
export * from "./AudioFileRegion"
export * from "./AudioFilePermissions"
export * from "./AudioFilePacketTableInfo"
export * from "./AudioFileMarkerList"
export * from "./AudioFileMarker"
export * from "./AudioFileFlags"
export * from "./AudioConverterPrimeInfo"
export * from "./AudioComponentValidationResult"
export * from "./AudioComponentPlugInInterface"
export * from "./AudioComponentInstantiationOptions"
export * from "./AudioComponentFlags"
export * from "./AudioComponentDescription"
export * from "./AudioCodecPrimeInfo"
export * from "./AudioCodecMagicCookieInfo"
export * from "./AudioBytePacketTranslationFlags"
export * from "./AudioBytePacketTranslation"
export * from "./AudioBalanceFadeType"
export * from "./AudioBalanceFade"
export * from "./AUVoiceIOSpeechActivityEvent"
export * from "./AUSpatializationAlgorithm"
export * from "./AUSpatialMixerSourceMode"
export * from "./AUSpatialMixerRenderingFlags"
export * from "./AUSpatialMixerPointSourceInHeadMode"
export * from "./AUSpatialMixerPersonalizedHRTFMode"
export * from "./AUSpatialMixerOutputType"
export * from "./AUSpatialMixerAttenuationCurve"
export * from "./AUScheduledAudioSliceFlags"
export * from "./AUSamplerInstrumentData"
export * from "./AUSamplerBankPresetData"
export * from "./AUReverbRoomType"
export * from "./AURenderEventType"
export * from "./AURenderEventHeader"
export * from "./AURenderEvent"
export * from "./AURenderCallbackStruct"
export * from "./AURecordedParameterEvent"
export * from "./AUPresetEvent"
export * from "./AUPreset"
export * from "./AUParameterTree"
export * from "./AUParameterNode"
export * from "./AUParameterGroup"
export * from "./AUParameterEventType"
export * from "./AUParameterEvent"
export * from "./AUParameterAutomationEventType"
export * from "./AUParameterAutomationEvent"
export * from "./AUParameter"
export * from "./AUNodeRenderCallback"
export * from "./AUNodeInteraction"
export * from "./AUMessageChannel"
export * from "./AUMIDIOutputCallbackStruct"
export * from "./AUMIDIEventList"
export * from "./AUMIDIEvent"
export * from "./AUInputSamplesInOutputCallbackStruct"
export * from "./AUHostTransportStateFlags"
export * from "./AUDependentParameter"
export * from "./AUChannelInfo"
export * from "./AUAudioUnitV2Bridge"
export * from "./AUAudioUnitPreset"
export * from "./AUAudioUnitFactory"
export * from "./AUAudioUnitBusType"
export * from "./AUAudioUnitBusArray"
export * from "./AUAudioUnitBus"
export * from "./AUAudioUnit"
export * from "./AU3DMixerRenderingFlags"
export * from "./AU3DMixerAttenuationCurve"

import * as AudioToolbox from 'AudioToolbox';
import * as Dispatch from 'Dispatch';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUEventListenerAddEventType(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUEventListenerCreate(param1: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<AudioToolbox.AudioUnitEvent>, Swift.UInt64, Swift.Float])=> void, param2: Swift.UnsafeMutableRawPointer, param3: CoreFoundation.CFRunLoop, param4: CoreFoundation.CFString, param5: Swift.Float, param6: Swift.Float, param7: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUEventListenerCreateWithDispatchQueue(param1: Swift.UnsafeMutablePointer, param2: Swift.Float, param3: Swift.Float, param4: Dispatch.DispatchQueue, param5: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<AudioToolbox.AudioUnitEvent>, Swift.UInt64, Swift.Float])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUEventListenerNotify(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUEventListenerRemoveEventType(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitEvent>): Swift.Int32;
export var AUEventSampleTimeImmediate: Swift.Int64
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphAddNode(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>, param3: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphAddRenderNotify(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphClearConnections(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphClose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphConnectNodeInput(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphCountNodeInteractions(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphDisconnectNodeInput(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetCPULoad(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetIndNode(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetInteractionInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<AudioToolbox.AUNodeInteraction>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetMaxCPULoad(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetNodeCount(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetNodeInteractions(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<AudioToolbox.AUNodeInteraction>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphGetNumberOfInteractions(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphInitialize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphIsInitialized(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphIsOpen(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphIsRunning(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphNodeInfo(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<AudioToolbox.AudioComponentDescription>, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphOpen(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphRemoveNode(param1: Swift.OpaquePointer, param2: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphRemoveRenderNotify(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphSetNodeInputCallback(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UnsafePointer<AudioToolbox.AURenderCallbackStruct>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphStart(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphStop(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUGraphUninitialize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUGraphUpdate(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUListenerAddParameter(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUListenerCreate(param1: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>, Swift.Float])=> void, param2: Swift.UnsafeMutableRawPointer, param3: CoreFoundation.CFRunLoop, param4: CoreFoundation.CFString, param5: Swift.Float, param6: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUListenerCreateWithDispatchQueue(param1: Swift.UnsafeMutablePointer, param2: Swift.Float, param3: Dispatch.DispatchQueue, param4: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>, Swift.Float])=> void): Swift.Int32;
/**
 * @paramLabel _
 */
export function AUListenerDispose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUListenerRemoveParameter(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUParameterFormatValue(param1: Swift.Double, param2: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>, param3: Swift.UnsafeMutablePointer<Swift.Int8>, param4: Swift.UInt32): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUParameterListenerNotify(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AUParameterSet(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>, param4: Swift.Float, param5: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUParameterValueFromLinear(param1: Swift.Float, param2: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AUParameterValueToLinear(param1: Swift.Float, param2: Swift.UnsafePointer<AudioToolbox.AudioUnitParameter>): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecAppendInputBufferList(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecAppendInputData(param1: Swift.OpaquePointer, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecInitialize(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param4: Swift.UnsafeRawPointer, param5: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecProduceOutputBufferList(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecProduceOutputPackets(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, param6: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioCodecReset(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioCodecSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioCodecUninitialize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentCopyConfigurationInfo(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentCopyName(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioComponentCount(param1: Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentFindNext(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentGetDescription(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioComponentDescription>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioComponentGetLastActiveTime(param1: Swift.OpaquePointer): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentGetVersion(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentInstanceCanDo(param1: Swift.OpaquePointer, param2: Swift.Int16): Swift.Bool;
/**
 * @paramLabel _
 */
export function AudioComponentInstanceDispose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioComponentInstanceGetComponent(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentInstanceNew(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentInstantiate(param1: Swift.OpaquePointer, param2: AudioToolbox.AudioComponentInstantiationOptions, param3: (param0: [Swift.OpaquePointer, Swift.Int32])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentRegister(param1: Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>, param2: CoreFoundation.CFString, param3: Swift.UInt32, param4: (param0: (Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>))=> Swift.UnsafeMutablePointer<AudioToolbox.AudioComponentPlugInInterface>): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentValidate(param1: Swift.OpaquePointer, param2: CoreFoundation.CFDictionary, param3: Swift.UnsafeMutablePointer<AudioToolbox.AudioComponentValidationResult>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioComponentValidateWithResults(param1: Swift.OpaquePointer, param2: CoreFoundation.CFDictionary, param3: (param0: [AudioToolbox.AudioComponentValidationResult, CoreFoundation.CFDictionary])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterConvertBuffer(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterConvertComplexBuffer(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>, param4: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioConverterDispose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterFillComplexBuffer(param1: Swift.OpaquePointer, param2: (param0: [Swift.OpaquePointer, Swift.UnsafeMutablePointer<Swift.UInt32>, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, Swift.UnsafeMutablePointer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, param6: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterNew(param1: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterNewSpecific(param1: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UInt32, param4: Swift.UnsafePointer<CoreAudioTypes.AudioClassDescription>, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioConverterReset(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioConverterSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioFileClose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileCountUserData(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileCreateWithURL(param1: CoreFoundation.CFURL, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param4: AudioToolbox.AudioFileFlags, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetGlobalInfo(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetGlobalInfoSize(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetUserData(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileGetUserDataSize(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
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
export function AudioFileInitializeWithCallbacks(param1: Swift.UnsafeMutableRawPointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64, Swift.UInt32, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Swift.UInt32>])=> Swift.Int32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64, Swift.UInt32, Swift.UnsafeRawPointer, Swift.UnsafeMutablePointer<Swift.UInt32>])=> Swift.Int32, param4: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.Int64, param5: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64])=> Swift.Int32, param6: Swift.UInt32, param7: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param8: AudioToolbox.AudioFileFlags, param9: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileOpenURL(param1: CoreFoundation.CFURL, param2: AudioToolbox.AudioFilePermissions, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileOpenWithCallbacks(param1: Swift.UnsafeMutableRawPointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64, Swift.UInt32, Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<Swift.UInt32>])=> Swift.Int32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64, Swift.UInt32, Swift.UnsafeRawPointer, Swift.UnsafeMutablePointer<Swift.UInt32>])=> Swift.Int32, param4: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.Int64, param5: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64])=> Swift.Int32, param6: Swift.UInt32, param7: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioFileOptimize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileReadBytes(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.Int64, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileReadPacketData(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.Int64, param6: Swift.UnsafeMutablePointer<Swift.UInt32>, param7: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileReadPackets(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.Int64, param6: Swift.UnsafeMutablePointer<Swift.UInt32>, param7: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileRemoveUserData(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileSetUserData(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioFileStreamClose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamOpen(param1: Swift.UnsafeMutableRawPointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32, Swift.UnsafeMutablePointer<AudioToolbox.AudioFileStreamPropertyFlags>])=> void, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.UInt32, Swift.UInt32, Swift.UnsafeRawPointer, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>])=> void, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamParseBytes(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: AudioToolbox.AudioFileStreamParseFlags): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamSeek(param1: Swift.OpaquePointer, param2: Swift.Int64, param3: Swift.UnsafeMutablePointer<Swift.Int64>, param4: Swift.UnsafeMutablePointer<AudioToolbox.AudioFileStreamSeekFlags>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileStreamSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileWriteBytes(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.Int64, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFileWritePackets(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.UInt32, param4: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.Int64, param6: Swift.UnsafeMutablePointer<Swift.UInt32>, param7: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFormatGetProperty(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioFormatGetPropertyInfo(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioOutputUnitPublish(param1: Swift.UnsafePointer<AudioToolbox.AudioComponentDescription>, param2: CoreFoundation.CFString, param3: Swift.UInt32, param4: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioOutputUnitStart(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioOutputUnitStop(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueAddPropertyListener(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32])=> void, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueAllocateBuffer(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueAllocateBufferWithPacketDescriptions(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueCreateTimeline(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueDeviceGetCurrentTime(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueDeviceGetNearestStartTime(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueDeviceTranslateTime(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param3: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueDispose(param1: Swift.OpaquePointer, param2: Swift.Bool): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueDisposeTimeline(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueEnqueueBuffer(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>, param3: Swift.UInt32, param4: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>): Swift.Int32;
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
 * @paramLabel _
 */
export function AudioQueueEnqueueBufferWithParameters(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>, param3: Swift.UInt32, param4: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, param5: Swift.UInt32, param6: Swift.UInt32, param7: Swift.UInt32, param8: Swift.UnsafePointer<AudioToolbox.AudioQueueParameterEvent>, param9: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param10: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioQueueFlush(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueFreeBuffer(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueGetCurrentTime(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>, param4: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueGetParameter(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueGetPropertySize(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueNewInput(param1: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>])=> void, param3: Swift.UnsafeMutableRawPointer, param4: CoreFoundation.CFRunLoop, param5: CoreFoundation.CFString, param6: Swift.UInt32, param7: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueNewInputWithDispatchQueue(param1: Swift.UnsafeMutablePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UInt32, param4: Dispatch.DispatchQueue, param5: (param0: [Swift.OpaquePointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueNewOutput(param1: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>])=> void, param3: Swift.UnsafeMutableRawPointer, param4: CoreFoundation.CFRunLoop, param5: CoreFoundation.CFString, param6: Swift.UInt32, param7: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueNewOutputWithDispatchQueue(param1: Swift.UnsafeMutablePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UInt32, param4: Dispatch.DispatchQueue, param5: (param0: [Swift.OpaquePointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueOfflineRender(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param3: Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueBuffer>, param4: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioQueuePause(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueuePrime(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioQueueProcessingTapDispose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueProcessingTapGetQueueTime(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Double>, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueProcessingTapGetSourceAudio(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>, param4: Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueProcessingTapFlags>, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueProcessingTapNew(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UnsafeMutablePointer<AudioToolbox.AudioQueueProcessingTapFlags>, Swift.UnsafeMutablePointer<Swift.UInt32>, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> void, param3: Swift.UnsafeMutableRawPointer, param4: AudioToolbox.AudioQueueProcessingTapFlags, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamBasicDescription>, param7: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueRemovePropertyListener(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32])=> void, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioQueueReset(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueSetOfflineRenderFormat(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param3: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueSetParameter(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.Float): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueStart(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioQueueStop(param1: Swift.OpaquePointer, param2: Swift.Bool): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesAddSystemSoundCompletion(param1: Swift.UInt32, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFString, param4: (param0: [Swift.UInt32, Swift.UnsafeMutableRawPointer])=> void, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesCreateSystemSoundID(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioServicesDisposeSystemSoundID(param1: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesGetProperty(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesGetPropertyInfo(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioServicesPlayAlertSound(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesPlayAlertSoundWithCompletion(param1: Swift.UInt32, param2: (param0: void)=> void): void;
/**
 * @paramLabel _
 */
export function AudioServicesPlaySystemSound(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesPlaySystemSoundWithCompletion(param1: Swift.UInt32, param2: (param0: void)=> void): void;
/**
 * @paramLabel _
 */
export function AudioServicesRemoveSystemSoundCompletion(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioServicesSetProperty(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.UInt32, param5: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitAddPropertyListener(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32, Swift.UInt32, Swift.UInt32])=> void, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitAddRenderNotify(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioUnitExtensionCopyComponentList(param1: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitExtensionSetComponentList(param1: CoreFoundation.CFString, param2: CoreFoundation.CFArray): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitGetParameter(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UnsafeMutableRawPointer, param6: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioUnitInitialize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitProcess(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, param3: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitProcessMultiple(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, param3: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param4: Swift.UInt32, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer<Swift.UnsafePointer>, param7: Swift.UInt32, param8: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitRemovePropertyListenerWithUserData(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.UInt32, Swift.UInt32, Swift.UInt32])=> void, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitRemoveRenderNotify(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitRender(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, param3: Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, param4: Swift.UInt32, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitReset(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitScheduleParameters(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<AudioToolbox.AudioUnitParameterEvent>, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitSetParameter(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.Float, param6: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AudioUnitSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UnsafeRawPointer, param6: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function AudioUnitUninitialize(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CAShow(param1: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CAShowFile(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeMutablePointer<Darwin.__sFILE>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CopyInstrumentInfoFromSoundBank(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CopyNameFromSoundBank(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function DisposeAUGraph(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function DisposeMusicEventIterator(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function DisposeMusicPlayer(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function DisposeMusicSequence(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileCreateWithURL(param1: CoreFoundation.CFURL, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, param4: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function ExtAudioFileDispose(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileGetPropertyInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileOpenURL(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileRead(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>, param3: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileSeek(param1: Swift.OpaquePointer, param2: Swift.Int64): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileTell(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Int64>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileWrapAudioFileID(param1: Swift.OpaquePointer, param2: Swift.Bool, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileWrite(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ExtAudioFileWriteAsync(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 */
export function GetAudioUnitParameterDisplayType(param1: AudioToolbox.AudioUnitParameterOptions): AudioToolbox.AudioUnitParameterOptions;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicDeviceMIDIEvent(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicDeviceMIDIEventList(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafePointer<CoreMIDI.MIDIEventList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicDeviceStartNote(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UInt32, param6: Swift.UnsafePointer<AudioToolbox.MusicDeviceNoteParams>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicDeviceStopNote(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicDeviceSysEx(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.UInt8>, param3: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicEventIteratorDeleteEvent(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorGetEventInfo(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Double>, param3: Swift.UnsafeMutablePointer<Swift.UInt32>, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorHasCurrentEvent(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorHasNextEvent(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorHasPreviousEvent(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicEventIteratorNextEvent(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicEventIteratorPreviousEvent(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorSeek(param1: Swift.OpaquePointer, param2: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorSetEventInfo(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicEventIteratorSetEventTime(param1: Swift.OpaquePointer, param2: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerGetBeatsForHostTime(param1: Swift.OpaquePointer, param2: Swift.UInt64, param3: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerGetHostTimeForBeats(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafeMutablePointer<Swift.UInt64>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerGetPlayRateScalar(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerGetSequence(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerGetTime(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerIsPlaying(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicPlayerPreroll(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerSetPlayRateScalar(param1: Swift.OpaquePointer, param2: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerSetSequence(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicPlayerSetTime(param1: Swift.OpaquePointer, param2: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicPlayerStart(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicPlayerStop(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceBarBeatTimeToBeats(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<AudioToolbox.CABarBeatTime>, param3: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceBeatsToBarBeatTime(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<AudioToolbox.CABarBeatTime>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceDisposeTrack(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceFileCreate(param1: Swift.OpaquePointer, param2: CoreFoundation.CFURL, param3: AudioToolbox.MusicSequenceFileTypeID, param4: AudioToolbox.MusicSequenceFileFlags, param5: Swift.Int16): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceFileCreateData(param1: Swift.OpaquePointer, param2: AudioToolbox.MusicSequenceFileTypeID, param3: AudioToolbox.MusicSequenceFileFlags, param4: Swift.Int16, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceFileLoad(param1: Swift.OpaquePointer, param2: CoreFoundation.CFURL, param3: AudioToolbox.MusicSequenceFileTypeID, param4: AudioToolbox.MusicSequenceLoadFlags): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceFileLoadData(param1: Swift.OpaquePointer, param2: CoreFoundation.CFData, param3: AudioToolbox.MusicSequenceFileTypeID, param4: AudioToolbox.MusicSequenceLoadFlags): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetAUGraph(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetBeatsForSeconds(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetIndTrack(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicSequenceGetInfoDictionary(param1: Swift.OpaquePointer): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetSMPTEResolution(param1: Swift.Int16, param2: Swift.UnsafeMutablePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer<Swift.UInt8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetSecondsForBeats(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetSequenceType(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<AudioToolbox.MusicSequenceType>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetTempoTrack(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetTrackCount(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceGetTrackIndex(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceNewTrack(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function MusicSequenceReverse(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceSetAUGraph(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceSetMIDIEndpoint(param1: Swift.OpaquePointer, param2: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceSetSMPTEResolution(param1: Swift.Int8, param2: Swift.UInt8): Swift.Int16;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceSetSequenceType(param1: Swift.OpaquePointer, param2: AudioToolbox.MusicSequenceType): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicSequenceSetUserCallback(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer, Swift.OpaquePointer, Swift.Double, Swift.UnsafePointer<AudioToolbox.MusicEventUserData>, Swift.Double, Swift.Double])=> void, param3: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackClear(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackCopyInsert(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double, param4: Swift.OpaquePointer, param5: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackCut(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackGetDestMIDIEndpoint(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackGetDestNode(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackGetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackGetSequence(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackMerge(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double, param4: Swift.OpaquePointer, param5: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackMoveEvents(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double, param4: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewAUPresetEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.AUPresetEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewExtendedNoteEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.ExtendedNoteOnEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewExtendedTempoEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewMIDIChannelEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.MIDIChannelMessage>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewMIDINoteEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.MIDINoteMessage>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewMIDIRawDataEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.MIDIRawData>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewMetaEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.MIDIMetaEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewParameterEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.ParameterEvent>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackNewUserEvent(param1: Swift.OpaquePointer, param2: Swift.Double, param3: Swift.UnsafePointer<AudioToolbox.MusicEventUserData>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackSetDestMIDIEndpoint(param1: Swift.OpaquePointer, param2: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackSetDestNode(param1: Swift.OpaquePointer, param2: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MusicTrackSetProperty(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function NewAUGraph(param1: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function NewMusicEventIterator(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function NewMusicPlayer(param1: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function NewMusicSequence(param1: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function NextAudioFileRegion(param1: Swift.UnsafePointer<AudioToolbox.AudioFileRegion>): Swift.UnsafeMutablePointer<AudioToolbox.AudioFileRegion>;
/**
 * @paramLabel _
 */
export function NumAudioFileMarkersToNumBytes(param1: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function NumBytesToNumAudioFileMarkers(param1: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function SetAudioUnitParameterDisplayType(param1: AudioToolbox.AudioUnitParameterOptions, param2: AudioToolbox.AudioUnitParameterOptions): AudioToolbox.AudioUnitParameterOptions;
export var k3DMixerParam_Azimuth: Swift.UInt32
export var k3DMixerParam_BusEnable: Swift.UInt32
export var k3DMixerParam_Distance: Swift.UInt32
export var k3DMixerParam_DryWetReverbBlend: Swift.UInt32
export var k3DMixerParam_Elevation: Swift.UInt32
export var k3DMixerParam_Enable: Swift.UInt32
export var k3DMixerParam_Gain: Swift.UInt32
export var k3DMixerParam_GlobalReverbGain: Swift.UInt32
export var k3DMixerParam_GlobalReverbGainInDecibels: Swift.UInt32
export var k3DMixerParam_MaxGain: Swift.UInt32
export var k3DMixerParam_MaxGainInDecibels: Swift.UInt32
export var k3DMixerParam_MinGain: Swift.UInt32
export var k3DMixerParam_MinGainInDecibels: Swift.UInt32
export var k3DMixerParam_ObstructionAttenuation: Swift.UInt32
export var k3DMixerParam_ObstructionAttenuationInDecibels: Swift.UInt32
export var k3DMixerParam_OcclusionAttenuation: Swift.UInt32
export var k3DMixerParam_OcclusionAttenuationInDecibels: Swift.UInt32
export var k3DMixerParam_PlaybackRate: Swift.UInt32
export var k3DMixerParam_PostAveragePower: Swift.UInt32
export var k3DMixerParam_PostPeakHoldLevel: Swift.UInt32
export var k3DMixerParam_PreAveragePower: Swift.UInt32
export var k3DMixerParam_PrePeakHoldLevel: Swift.UInt32
export var k3DMixerParam_ReverbBlend: Swift.UInt32
export var kAUGraphErr_CannotDoInCurrentContext: Swift.Int32
export var kAUGraphErr_InvalidAudioUnit: Swift.Int32
export var kAUGraphErr_InvalidConnection: Swift.Int32
export var kAUGraphErr_NodeNotFound: Swift.Int32
export var kAUGraphErr_OutputNodeErr: Swift.Int32
export var kAUGroupParameterID_AllNotesOff: Swift.UInt32
export var kAUGroupParameterID_AllSoundOff: Swift.UInt32
export var kAUGroupParameterID_ChannelPressure: Swift.UInt32
export var kAUGroupParameterID_DataEntry: Swift.UInt32
export var kAUGroupParameterID_DataEntry_LSB: Swift.UInt32
export var kAUGroupParameterID_Expression: Swift.UInt32
export var kAUGroupParameterID_Expression_LSB: Swift.UInt32
export var kAUGroupParameterID_Foot: Swift.UInt32
export var kAUGroupParameterID_Foot_LSB: Swift.UInt32
export var kAUGroupParameterID_KeyPressure: Swift.UInt32
export var kAUGroupParameterID_KeyPressure_FirstKey: Swift.UInt32
export var kAUGroupParameterID_KeyPressure_LastKey: Swift.UInt32
export var kAUGroupParameterID_ModWheel: Swift.UInt32
export var kAUGroupParameterID_ModWheel_LSB: Swift.UInt32
export var kAUGroupParameterID_Pan: Swift.UInt32
export var kAUGroupParameterID_Pan_LSB: Swift.UInt32
export var kAUGroupParameterID_PitchBend: Swift.UInt32
export var kAUGroupParameterID_ResetAllControllers: Swift.UInt32
export var kAUGroupParameterID_Sostenuto: Swift.UInt32
export var kAUGroupParameterID_Sustain: Swift.UInt32
export var kAUGroupParameterID_Volume: Swift.UInt32
export var kAUGroupParameterID_Volume_LSB: Swift.UInt32
export var kAULowShelfParam_CutoffFrequency: Swift.UInt32
export var kAULowShelfParam_Gain: Swift.UInt32
export var kAUMIDISynthProperty_EnablePreload: Swift.UInt32
export var kAUNBandEQFilterType_2ndOrderButterworthHighPass: Swift.Int
export var kAUNBandEQFilterType_2ndOrderButterworthLowPass: Swift.Int
export var kAUNBandEQFilterType_BandPass: Swift.Int
export var kAUNBandEQFilterType_BandStop: Swift.Int
export var kAUNBandEQFilterType_HighShelf: Swift.Int
export var kAUNBandEQFilterType_LowShelf: Swift.Int
export var kAUNBandEQFilterType_Parametric: Swift.Int
export var kAUNBandEQFilterType_ResonantHighPass: Swift.Int
export var kAUNBandEQFilterType_ResonantHighShelf: Swift.Int
export var kAUNBandEQFilterType_ResonantLowPass: Swift.Int
export var kAUNBandEQFilterType_ResonantLowShelf: Swift.Int
export var kAUNBandEQParam_Bandwidth: Swift.UInt32
export var kAUNBandEQParam_BypassBand: Swift.UInt32
export var kAUNBandEQParam_FilterType: Swift.UInt32
export var kAUNBandEQParam_Frequency: Swift.UInt32
export var kAUNBandEQParam_Gain: Swift.UInt32
export var kAUNBandEQParam_GlobalGain: Swift.UInt32
export var kAUNBandEQProperty_BiquadCoefficients: Swift.UInt32
export var kAUNBandEQProperty_MaxNumberOfBands: Swift.UInt32
export var kAUNBandEQProperty_NumberOfBands: Swift.UInt32
export var kAUNodeInteraction_Connection: Swift.UInt32
export var kAUNodeInteraction_InputCallback: Swift.UInt32
export var kAUParameterListener_AnyParameter: Swift.UInt32
export var kAUSamplerParam_CoarseTuning: Swift.UInt32
export var kAUSamplerParam_FineTuning: Swift.UInt32
export var kAUSamplerParam_Gain: Swift.UInt32
export var kAUSamplerParam_Pan: Swift.UInt32
export var kAUSamplerProperty_BankAndPreset: Swift.UInt32
export var kAUSamplerProperty_LoadAudioFiles: Swift.UInt32
export var kAUSamplerProperty_LoadInstrument: Swift.UInt32
export var kAUSamplerProperty_LoadPresetFromBank: Swift.UInt32
export var kAUSampler_DefaultBankLSB: Swift.Int
export var kAUSampler_DefaultMelodicBankMSB: Swift.Int
export var kAUSampler_DefaultPercussionBankMSB: Swift.Int
export var kAUSoundIsolationParam_SoundToIsolate: Swift.UInt32
export var kAUSoundIsolationParam_WetDryMixPercent: Swift.UInt32
export var kAUSoundIsolationSoundType_Voice: Swift.Int
export var kAUVoiceIOProperty_BypassVoiceProcessing: Swift.UInt32
export var kAUVoiceIOProperty_DuckNonVoiceAudio: Swift.UInt32
export var kAUVoiceIOProperty_MuteOutput: Swift.UInt32
export var kAUVoiceIOProperty_MutedSpeechActivityEventListener: Swift.UInt32
export var kAUVoiceIOProperty_VoiceProcessingEnableAGC: Swift.UInt32
export var kAUVoiceIOProperty_VoiceProcessingQuality: Swift.UInt32
export var kAppleHardwareAudioCodecManufacturer: Swift.UInt32
export var kAppleSoftwareAudioCodecManufacturer: Swift.UInt32
export var kAudioCodecAppendInputBufferListSelect: Swift.UInt32
export var kAudioCodecAppendInputDataSelect: Swift.UInt32
export var kAudioCodecBadDataError: Swift.Int32
export var kAudioCodecBadPropertySizeError: Swift.Int32
export var kAudioCodecBitRateControlMode_Constant: Swift.UInt32
export var kAudioCodecBitRateControlMode_LongTermAverage: Swift.UInt32
export var kAudioCodecBitRateControlMode_Variable: Swift.UInt32
export var kAudioCodecBitRateControlMode_VariableConstrained: Swift.UInt32
export var kAudioCodecBitRateFormat: Swift.UInt32
export var kAudioCodecBitRateFormat_ABR: Swift.UInt32
export var kAudioCodecBitRateFormat_CBR: Swift.UInt32
export var kAudioCodecBitRateFormat_VBR: Swift.UInt32
export var kAudioCodecDelayMode_Compatibility: Swift.UInt32
export var kAudioCodecDelayMode_Minimum: Swift.UInt32
export var kAudioCodecDelayMode_Optimal: Swift.UInt32
export var kAudioCodecDoesSampleRateConversion: Swift.UInt32
export var kAudioCodecExtendFrequencies: Swift.UInt32
export var kAudioCodecGetPropertyInfoSelect: Swift.UInt32
export var kAudioCodecGetPropertySelect: Swift.UInt32
export var kAudioCodecIllegalOperationError: Swift.Int32
export var kAudioCodecInitializeSelect: Swift.UInt32
export var kAudioCodecInputFormatsForOutputFormat: Swift.UInt32
export var kAudioCodecNoError: Swift.Int32
export var kAudioCodecNotEnoughBufferSpaceError: Swift.Int32
export var kAudioCodecOutputFormatsForInputFormat: Swift.UInt32
export var kAudioCodecOutputPrecedence: Swift.UInt32
export var kAudioCodecOutputPrecedenceBitRate: Swift.UInt32
export var kAudioCodecOutputPrecedenceNone: Swift.UInt32
export var kAudioCodecOutputPrecedenceSampleRate: Swift.UInt32
export var kAudioCodecPrimeMethod_None: Swift.UInt32
export var kAudioCodecPrimeMethod_Normal: Swift.UInt32
export var kAudioCodecPrimeMethod_Pre: Swift.UInt32
export var kAudioCodecProduceOutputBufferListSelect: Swift.UInt32
export var kAudioCodecProduceOutputDataSelect: Swift.UInt32
export var kAudioCodecProduceOutputPacketAtEOF: Swift.UInt32
export var kAudioCodecProduceOutputPacketFailure: Swift.UInt32
export var kAudioCodecProduceOutputPacketNeedsMoreInputData: Swift.UInt32
export var kAudioCodecProduceOutputPacketSuccess: Swift.UInt32
export var kAudioCodecProduceOutputPacketSuccessConcealed: Swift.UInt32
export var kAudioCodecProduceOutputPacketSuccessHasMore: Swift.UInt32
export var kAudioCodecPropertyAdjustLocalQuality: Swift.UInt32
export var kAudioCodecPropertyApplicableBitRateRange: Swift.UInt32
export var kAudioCodecPropertyApplicableInputSampleRates: Swift.UInt32
export var kAudioCodecPropertyApplicableOutputSampleRates: Swift.UInt32
export var kAudioCodecPropertyAvailableBitRateRange: Swift.UInt32
export var kAudioCodecPropertyAvailableBitRates: Swift.UInt32
export var kAudioCodecPropertyAvailableInputChannelLayoutTags: Swift.UInt32
export var kAudioCodecPropertyAvailableInputChannelLayouts: Swift.UInt32
export var kAudioCodecPropertyAvailableInputSampleRates: Swift.UInt32
export var kAudioCodecPropertyAvailableNumberChannels: Swift.UInt32
export var kAudioCodecPropertyAvailableOutputChannelLayoutTags: Swift.UInt32
export var kAudioCodecPropertyAvailableOutputChannelLayouts: Swift.UInt32
export var kAudioCodecPropertyAvailableOutputSampleRates: Swift.UInt32
export var kAudioCodecPropertyBitRateControlMode: Swift.UInt32
export var kAudioCodecPropertyBitRateForVBR: Swift.UInt32
export var kAudioCodecPropertyCurrentInputChannelLayout: Swift.UInt32
export var kAudioCodecPropertyCurrentInputFormat: Swift.UInt32
export var kAudioCodecPropertyCurrentInputSampleRate: Swift.UInt32
export var kAudioCodecPropertyCurrentOutputChannelLayout: Swift.UInt32
export var kAudioCodecPropertyCurrentOutputFormat: Swift.UInt32
export var kAudioCodecPropertyCurrentOutputSampleRate: Swift.UInt32
export var kAudioCodecPropertyCurrentTargetBitRate: Swift.UInt32
export var kAudioCodecPropertyDelayMode: Swift.UInt32
export var kAudioCodecPropertyDoesSampleRateConversion: Swift.UInt32
export var kAudioCodecPropertyDynamicRangeControlMode: Swift.UInt32
export var kAudioCodecPropertyEmploysDependentPackets: Swift.UInt32
export var kAudioCodecPropertyFormatCFString: Swift.UInt32
export var kAudioCodecPropertyFormatInfo: Swift.UInt32
export var kAudioCodecPropertyFormatList: Swift.UInt32
export var kAudioCodecPropertyHasVariablePacketByteSizes: Swift.UInt32
export var kAudioCodecPropertyInputBufferSize: Swift.UInt32
export var kAudioCodecPropertyInputChannelLayout: Swift.UInt32
export var kAudioCodecPropertyInputFormatsForOutputFormat: Swift.UInt32
export var kAudioCodecPropertyIsInitialized: Swift.UInt32
export var kAudioCodecPropertyMagicCookie: Swift.UInt32
export var kAudioCodecPropertyManufacturerCFString: Swift.UInt32
export var kAudioCodecPropertyMaximumPacketByteSize: Swift.UInt32
export var kAudioCodecPropertyMinimumDelayMode: Swift.UInt32
export var kAudioCodecPropertyMinimumNumberInputPackets: Swift.UInt32
export var kAudioCodecPropertyMinimumNumberOutputPackets: Swift.UInt32
export var kAudioCodecPropertyNameCFString: Swift.UInt32
export var kAudioCodecPropertyOutputChannelLayout: Swift.UInt32
export var kAudioCodecPropertyOutputFormatsForInputFormat: Swift.UInt32
export var kAudioCodecPropertyPacketFrameSize: Swift.UInt32
export var kAudioCodecPropertyPacketSizeLimitForVBR: Swift.UInt32
export var kAudioCodecPropertyPaddedZeros: Swift.UInt32
export var kAudioCodecPropertyPrimeInfo: Swift.UInt32
export var kAudioCodecPropertyPrimeMethod: Swift.UInt32
export var kAudioCodecPropertyProgramTargetLevel: Swift.UInt32
export var kAudioCodecPropertyProgramTargetLevelConstant: Swift.UInt32
export var kAudioCodecPropertyQualitySetting: Swift.UInt32
export var kAudioCodecPropertyRecommendedBitRateRange: Swift.UInt32
export var kAudioCodecPropertyRequiresPacketDescription: Swift.UInt32
export var kAudioCodecPropertySettings: Swift.UInt32
export var kAudioCodecPropertySoundQualityForVBR: Swift.UInt32
export var kAudioCodecPropertySupportedInputFormats: Swift.UInt32
export var kAudioCodecPropertySupportedOutputFormats: Swift.UInt32
export var kAudioCodecPropertyUsedInputBufferSize: Swift.UInt32
export var kAudioCodecPropertyZeroFramesPadded: Swift.UInt32
export var kAudioCodecQuality_High: Swift.UInt32
export var kAudioCodecQuality_Low: Swift.UInt32
export var kAudioCodecQuality_Max: Swift.UInt32
export var kAudioCodecQuality_Medium: Swift.UInt32
export var kAudioCodecQuality_Min: Swift.UInt32
export var kAudioCodecResetSelect: Swift.UInt32
export var kAudioCodecSetPropertySelect: Swift.UInt32
export var kAudioCodecStateError: Swift.Int32
export var kAudioCodecUninitializeSelect: Swift.UInt32
export var kAudioCodecUnknownPropertyError: Swift.Int32
export var kAudioCodecUnspecifiedError: Swift.Int32
export var kAudioCodecUnsupportedFormatError: Swift.Int32
export var kAudioCodecUseRecommendedSampleRate: Swift.UInt32
export var kAudioComponentErr_DuplicateDescription: Swift.Int32
export var kAudioComponentErr_InitializationTimedOut: Swift.Int32
export var kAudioComponentErr_InstanceInvalidated: Swift.Int32
export var kAudioComponentErr_InstanceTimedOut: Swift.Int32
export var kAudioComponentErr_InvalidFormat: Swift.Int32
export var kAudioComponentErr_NotPermitted: Swift.Int32
export var kAudioComponentErr_TooManyInstances: Swift.Int32
export var kAudioComponentErr_UnsupportedType: Swift.Int32
export var kAudioComponentInstanceInvalidationNotification: CoreFoundation.CFString
export var kAudioComponentRegistrationsChangedNotification: CoreFoundation.CFString
export var kAudioConverterApplicableEncodeBitRates: Swift.UInt32
export var kAudioConverterApplicableEncodeSampleRates: Swift.UInt32
export var kAudioConverterAvailableEncodeBitRates: Swift.UInt32
export var kAudioConverterAvailableEncodeChannelLayoutTags: Swift.UInt32
export var kAudioConverterAvailableEncodeSampleRates: Swift.UInt32
export var kAudioConverterChannelMap: Swift.UInt32
export var kAudioConverterCodecQuality: Swift.UInt32
export var kAudioConverterCompressionMagicCookie: Swift.UInt32
export var kAudioConverterCurrentInputStreamDescription: Swift.UInt32
export var kAudioConverterCurrentOutputStreamDescription: Swift.UInt32
export var kAudioConverterDecompressionMagicCookie: Swift.UInt32
export var kAudioConverterEncodeAdjustableSampleRate: Swift.UInt32
export var kAudioConverterEncodeBitRate: Swift.UInt32
export var kAudioConverterErr_BadPropertySizeError: Swift.Int32
export var kAudioConverterErr_FormatNotSupported: Swift.Int32
export var kAudioConverterErr_HardwareInUse: Swift.Int32
export var kAudioConverterErr_InputSampleRateOutOfRange: Swift.Int32
export var kAudioConverterErr_InvalidInputSize: Swift.Int32
export var kAudioConverterErr_InvalidOutputSize: Swift.Int32
export var kAudioConverterErr_NoHardwarePermission: Swift.Int32
export var kAudioConverterErr_OperationNotSupported: Swift.Int32
export var kAudioConverterErr_OutputSampleRateOutOfRange: Swift.Int32
export var kAudioConverterErr_PropertyNotSupported: Swift.Int32
export var kAudioConverterErr_RequiresPacketDescriptionsError: Swift.Int32
export var kAudioConverterErr_UnspecifiedError: Swift.Int32
export var kAudioConverterInputChannelLayout: Swift.UInt32
export var kAudioConverterOutputChannelLayout: Swift.UInt32
export var kAudioConverterPrimeInfo: Swift.UInt32
export var kAudioConverterPrimeMethod: Swift.UInt32
export var kAudioConverterPropertyBitDepthHint: Swift.UInt32
export var kAudioConverterPropertyCalculateInputBufferSize: Swift.UInt32
export var kAudioConverterPropertyCalculateOutputBufferSize: Swift.UInt32
export var kAudioConverterPropertyCanResumeFromInterruption: Swift.UInt32
export var kAudioConverterPropertyFormatList: Swift.UInt32
export var kAudioConverterPropertyInputCodecParameters: Swift.UInt32
export var kAudioConverterPropertyMaximumInputBufferSize: Swift.UInt32
export var kAudioConverterPropertyMaximumInputPacketSize: Swift.UInt32
export var kAudioConverterPropertyMaximumOutputPacketSize: Swift.UInt32
export var kAudioConverterPropertyMinimumInputBufferSize: Swift.UInt32
export var kAudioConverterPropertyMinimumOutputBufferSize: Swift.UInt32
export var kAudioConverterPropertyOutputCodecParameters: Swift.UInt32
export var kAudioConverterPropertySettings: Swift.UInt32
export var kAudioConverterQuality_High: Swift.UInt32
export var kAudioConverterQuality_Low: Swift.UInt32
export var kAudioConverterQuality_Max: Swift.UInt32
export var kAudioConverterQuality_Medium: Swift.UInt32
export var kAudioConverterQuality_Min: Swift.UInt32
export var kAudioConverterSampleRateConverterAlgorithm: Swift.UInt32
export var kAudioConverterSampleRateConverterComplexity: Swift.UInt32
export var kAudioConverterSampleRateConverterComplexity_Linear: Swift.UInt32
export var kAudioConverterSampleRateConverterComplexity_Mastering: Swift.UInt32
export var kAudioConverterSampleRateConverterComplexity_MinimumPhase: Swift.UInt32
export var kAudioConverterSampleRateConverterComplexity_Normal: Swift.UInt32
export var kAudioConverterSampleRateConverterInitialPhase: Swift.UInt32
export var kAudioConverterSampleRateConverterQuality: Swift.UInt32
export var kAudioDecoderComponentType: Swift.UInt32
export var kAudioEncoderComponentType: Swift.UInt32
export var kAudioFile3GP2Type: Swift.UInt32
export var kAudioFile3GPType: Swift.UInt32
export var kAudioFileAAC_ADTSType: Swift.UInt32
export var kAudioFileAC3Type: Swift.UInt32
export var kAudioFileAIFCType: Swift.UInt32
export var kAudioFileAIFFType: Swift.UInt32
export var kAudioFileAMRType: Swift.UInt32
export var kAudioFileBW64Type: Swift.UInt32
export var kAudioFileBadPropertySizeError: Swift.Int32
export var kAudioFileCAFType: Swift.UInt32
export var kAudioFileDoesNotAllow64BitDataSizeError: Swift.Int32
export var kAudioFileEndOfFileError: Swift.Int32
export var kAudioFileFLACType: Swift.UInt32
export var kAudioFileFileNotFoundError: Swift.Int32
export var kAudioFileGlobalInfo_AllExtensions: Swift.UInt32
export var kAudioFileGlobalInfo_AllHFSTypeCodes: Swift.UInt32
export var kAudioFileGlobalInfo_AllMIMETypes: Swift.UInt32
export var kAudioFileGlobalInfo_AllUTIs: Swift.UInt32
export var kAudioFileGlobalInfo_AvailableFormatIDs: Swift.UInt32
export var kAudioFileGlobalInfo_AvailableStreamDescriptionsForFormat: Swift.UInt32
export var kAudioFileGlobalInfo_ExtensionsForType: Swift.UInt32
export var kAudioFileGlobalInfo_FileTypeName: Swift.UInt32
export var kAudioFileGlobalInfo_HFSTypeCodesForType: Swift.UInt32
export var kAudioFileGlobalInfo_MIMETypesForType: Swift.UInt32
export var kAudioFileGlobalInfo_ReadableTypes: Swift.UInt32
export var kAudioFileGlobalInfo_TypesForExtension: Swift.UInt32
export var kAudioFileGlobalInfo_TypesForHFSTypeCode: Swift.UInt32
export var kAudioFileGlobalInfo_TypesForMIMEType: Swift.UInt32
export var kAudioFileGlobalInfo_TypesForUTI: Swift.UInt32
export var kAudioFileGlobalInfo_UTIsForType: Swift.UInt32
export var kAudioFileGlobalInfo_WritableTypes: Swift.UInt32
export var kAudioFileInvalidChunkError: Swift.Int32
export var kAudioFileInvalidFileError: Swift.Int32
export var kAudioFileInvalidPacketDependencyError: Swift.Int32
export var kAudioFileInvalidPacketOffsetError: Swift.Int32
export var kAudioFileLATMInLOASType: Swift.UInt32
export var kAudioFileLoopDirection_Backward: Swift.UInt32
export var kAudioFileLoopDirection_Forward: Swift.UInt32
export var kAudioFileLoopDirection_ForwardAndBackward: Swift.UInt32
export var kAudioFileLoopDirection_NoLooping: Swift.UInt32
export var kAudioFileM4AType: Swift.UInt32
export var kAudioFileM4BType: Swift.UInt32
export var kAudioFileMP1Type: Swift.UInt32
export var kAudioFileMP2Type: Swift.UInt32
export var kAudioFileMP3Type: Swift.UInt32
export var kAudioFileMPEG4Type: Swift.UInt32
export var kAudioFileMarkerType_Generic: Swift.UInt32
export var kAudioFileNextType: Swift.UInt32
export var kAudioFileNotOpenError: Swift.Int32
export var kAudioFileNotOptimizedError: Swift.Int32
export var kAudioFileOperationNotSupportedError: Swift.Int32
export var kAudioFilePermissionsError: Swift.Int32
export var kAudioFilePositionError: Swift.Int32
export var kAudioFilePropertyAlbumArtwork: Swift.UInt32
export var kAudioFilePropertyAudioDataByteCount: Swift.UInt32
export var kAudioFilePropertyAudioDataPacketCount: Swift.UInt32
export var kAudioFilePropertyAudioTrackCount: Swift.UInt32
export var kAudioFilePropertyBitRate: Swift.UInt32
export var kAudioFilePropertyByteToPacket: Swift.UInt32
export var kAudioFilePropertyChannelLayout: Swift.UInt32
export var kAudioFilePropertyChunkIDs: Swift.UInt32
export var kAudioFilePropertyDataFormat: Swift.UInt32
export var kAudioFilePropertyDataFormatName: Swift.UInt32
export var kAudioFilePropertyDataOffset: Swift.UInt32
export var kAudioFilePropertyDeferSizeUpdates: Swift.UInt32
export var kAudioFilePropertyEstimatedDuration: Swift.UInt32
export var kAudioFilePropertyFileFormat: Swift.UInt32
export var kAudioFilePropertyFormatList: Swift.UInt32
export var kAudioFilePropertyFrameToPacket: Swift.UInt32
export var kAudioFilePropertyID3Tag: Swift.UInt32
export var kAudioFilePropertyID3TagOffset: Swift.UInt32
export var kAudioFilePropertyInfoDictionary: Swift.UInt32
export var kAudioFilePropertyIsOptimized: Swift.UInt32
export var kAudioFilePropertyMagicCookieData: Swift.UInt32
export var kAudioFilePropertyMarkerList: Swift.UInt32
export var kAudioFilePropertyMaximumPacketSize: Swift.UInt32
export var kAudioFilePropertyNextIndependentPacket: Swift.UInt32
export var kAudioFilePropertyPacketRangeByteCountUpperBound: Swift.UInt32
export var kAudioFilePropertyPacketSizeUpperBound: Swift.UInt32
export var kAudioFilePropertyPacketTableInfo: Swift.UInt32
export var kAudioFilePropertyPacketToByte: Swift.UInt32
export var kAudioFilePropertyPacketToDependencyInfo: Swift.UInt32
export var kAudioFilePropertyPacketToFrame: Swift.UInt32
export var kAudioFilePropertyPacketToRollDistance: Swift.UInt32
export var kAudioFilePropertyPreviousIndependentPacket: Swift.UInt32
export var kAudioFilePropertyRegionList: Swift.UInt32
export var kAudioFilePropertyReserveDuration: Swift.UInt32
export var kAudioFilePropertyRestrictsRandomAccess: Swift.UInt32
export var kAudioFilePropertySourceBitDepth: Swift.UInt32
export var kAudioFilePropertyUseAudioTrack: Swift.UInt32
export var kAudioFileRF64Type: Swift.UInt32
export var kAudioFileSoundDesigner2Type: Swift.UInt32
export var kAudioFileStreamError_BadPropertySize: Swift.Int32
export var kAudioFileStreamError_DataUnavailable: Swift.Int32
export var kAudioFileStreamError_DiscontinuityCantRecover: Swift.Int32
export var kAudioFileStreamError_IllegalOperation: Swift.Int32
export var kAudioFileStreamError_InvalidFile: Swift.Int32
export var kAudioFileStreamError_InvalidPacketOffset: Swift.Int32
export var kAudioFileStreamError_NotOptimized: Swift.Int32
export var kAudioFileStreamError_UnspecifiedError: Swift.Int32
export var kAudioFileStreamError_UnsupportedDataFormat: Swift.Int32
export var kAudioFileStreamError_UnsupportedFileType: Swift.Int32
export var kAudioFileStreamError_UnsupportedProperty: Swift.Int32
export var kAudioFileStreamError_ValueUnknown: Swift.Int32
export var kAudioFileStreamProperty_AudioDataByteCount: Swift.UInt32
export var kAudioFileStreamProperty_AudioDataPacketCount: Swift.UInt32
export var kAudioFileStreamProperty_AverageBytesPerPacket: Swift.UInt32
export var kAudioFileStreamProperty_BitRate: Swift.UInt32
export var kAudioFileStreamProperty_ByteToPacket: Swift.UInt32
export var kAudioFileStreamProperty_ChannelLayout: Swift.UInt32
export var kAudioFileStreamProperty_DataFormat: Swift.UInt32
export var kAudioFileStreamProperty_DataOffset: Swift.UInt32
export var kAudioFileStreamProperty_FileFormat: Swift.UInt32
export var kAudioFileStreamProperty_FormatList: Swift.UInt32
export var kAudioFileStreamProperty_FrameToPacket: Swift.UInt32
export var kAudioFileStreamProperty_InfoDictionary: Swift.UInt32
export var kAudioFileStreamProperty_MagicCookieData: Swift.UInt32
export var kAudioFileStreamProperty_MaximumPacketSize: Swift.UInt32
export var kAudioFileStreamProperty_NextIndependentPacket: Swift.UInt32
export var kAudioFileStreamProperty_PacketSizeUpperBound: Swift.UInt32
export var kAudioFileStreamProperty_PacketTableInfo: Swift.UInt32
export var kAudioFileStreamProperty_PacketToByte: Swift.UInt32
export var kAudioFileStreamProperty_PacketToDependencyInfo: Swift.UInt32
export var kAudioFileStreamProperty_PacketToFrame: Swift.UInt32
export var kAudioFileStreamProperty_PacketToRollDistance: Swift.UInt32
export var kAudioFileStreamProperty_PreviousIndependentPacket: Swift.UInt32
export var kAudioFileStreamProperty_ReadyToProducePackets: Swift.UInt32
export var kAudioFileStreamProperty_RestrictsRandomAccess: Swift.UInt32
export var kAudioFileUnspecifiedError: Swift.Int32
export var kAudioFileUnsupportedDataFormatError: Swift.Int32
export var kAudioFileUnsupportedFileTypeError: Swift.Int32
export var kAudioFileUnsupportedPropertyError: Swift.Int32
export var kAudioFileWAVEType: Swift.UInt32
export var kAudioFileWave64Type: Swift.UInt32
export var kAudioFormatBadPropertySizeError: Swift.Int32
export var kAudioFormatBadSpecifierSizeError: Swift.Int32
export var kAudioFormatProperty_ASBDFromESDS: Swift.UInt32
export var kAudioFormatProperty_ASBDFromMPEGPacket: Swift.UInt32
export var kAudioFormatProperty_AreChannelLayoutsEquivalent: Swift.UInt32
export var kAudioFormatProperty_AvailableDecodeNumberChannels: Swift.UInt32
export var kAudioFormatProperty_AvailableEncodeBitRates: Swift.UInt32
export var kAudioFormatProperty_AvailableEncodeChannelLayoutTags: Swift.UInt32
export var kAudioFormatProperty_AvailableEncodeNumberChannels: Swift.UInt32
export var kAudioFormatProperty_AvailableEncodeSampleRates: Swift.UInt32
export var kAudioFormatProperty_BalanceFade: Swift.UInt32
export var kAudioFormatProperty_BitmapForLayoutTag: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutForBitmap: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutForTag: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutFromESDS: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutHash: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutName: Swift.UInt32
export var kAudioFormatProperty_ChannelLayoutSimpleName: Swift.UInt32
export var kAudioFormatProperty_ChannelMap: Swift.UInt32
export var kAudioFormatProperty_ChannelName: Swift.UInt32
export var kAudioFormatProperty_ChannelShortName: Swift.UInt32
export var kAudioFormatProperty_DecodeFormatIDs: Swift.UInt32
export var kAudioFormatProperty_Decoders: Swift.UInt32
export var kAudioFormatProperty_EncodeFormatIDs: Swift.UInt32
export var kAudioFormatProperty_Encoders: Swift.UInt32
export var kAudioFormatProperty_FirstPlayableFormatFromList: Swift.UInt32
export var kAudioFormatProperty_FormatEmploysDependentPackets: Swift.UInt32
export var kAudioFormatProperty_FormatInfo: Swift.UInt32
export var kAudioFormatProperty_FormatIsEncrypted: Swift.UInt32
export var kAudioFormatProperty_FormatIsExternallyFramed: Swift.UInt32
export var kAudioFormatProperty_FormatIsVBR: Swift.UInt32
export var kAudioFormatProperty_FormatList: Swift.UInt32
export var kAudioFormatProperty_FormatName: Swift.UInt32
export var kAudioFormatProperty_HardwareCodecCapabilities: Swift.UInt32
export var kAudioFormatProperty_ID3TagSize: Swift.UInt32
export var kAudioFormatProperty_ID3TagToDictionary: Swift.UInt32
export var kAudioFormatProperty_MatrixMixMap: Swift.UInt32
export var kAudioFormatProperty_NumberOfChannelsForLayout: Swift.UInt32
export var kAudioFormatProperty_OutputFormatList: Swift.UInt32
export var kAudioFormatProperty_PanningMatrix: Swift.UInt32
export var kAudioFormatProperty_TagForChannelLayout: Swift.UInt32
export var kAudioFormatProperty_TagsForNumberOfChannels: Swift.UInt32
export var kAudioFormatProperty_ValidateChannelLayout: Swift.UInt32
export var kAudioFormatUnknownFormatError: Swift.Int32
export var kAudioFormatUnspecifiedError: Swift.Int32
export var kAudioFormatUnsupportedDataFormatError: Swift.Int32
export var kAudioFormatUnsupportedPropertyError: Swift.Int32
export var kAudioOutputUnitProperty_ChannelMap: Swift.UInt32
export var kAudioOutputUnitProperty_CurrentDevice: Swift.UInt32
export var kAudioOutputUnitProperty_EnableIO: Swift.UInt32
export var kAudioOutputUnitProperty_HasIO: Swift.UInt32
export var kAudioOutputUnitProperty_HostReceivesRemoteControlEvents: Swift.UInt32
export var kAudioOutputUnitProperty_HostTransportState: Swift.UInt32
export var kAudioOutputUnitProperty_IsRunning: Swift.UInt32
export var kAudioOutputUnitProperty_MIDICallbacks: Swift.UInt32
export var kAudioOutputUnitProperty_NodeComponentDescription: Swift.UInt32
export var kAudioOutputUnitProperty_RemoteControlToHost: Swift.UInt32
export var kAudioOutputUnitProperty_SetInputCallback: Swift.UInt32
export var kAudioOutputUnitProperty_StartTime: Swift.UInt32
export var kAudioOutputUnitProperty_StartTimestampsAtZero: Swift.UInt32
export var kAudioOutputUnitRange: Swift.Int
export var kAudioOutputUnitStartSelect: Swift.Int
export var kAudioOutputUnitStopSelect: Swift.Int
export var kAudioQueueDeviceProperty_NumberChannels: Swift.UInt32
export var kAudioQueueDeviceProperty_SampleRate: Swift.UInt32
export var kAudioQueueErr_BufferEmpty: Swift.Int32
export var kAudioQueueErr_BufferEnqueuedTwice: Swift.Int32
export var kAudioQueueErr_BufferInQueue: Swift.Int32
export var kAudioQueueErr_CannotStart: Swift.Int32
export var kAudioQueueErr_CannotStartYet: Swift.Int32
export var kAudioQueueErr_CodecNotFound: Swift.Int32
export var kAudioQueueErr_DisposalPending: Swift.Int32
export var kAudioQueueErr_EnqueueDuringReset: Swift.Int32
export var kAudioQueueErr_InvalidBuffer: Swift.Int32
export var kAudioQueueErr_InvalidCodecAccess: Swift.Int32
export var kAudioQueueErr_InvalidDevice: Swift.Int32
export var kAudioQueueErr_InvalidOfflineMode: Swift.Int32
export var kAudioQueueErr_InvalidParameter: Swift.Int32
export var kAudioQueueErr_InvalidProperty: Swift.Int32
export var kAudioQueueErr_InvalidPropertySize: Swift.Int32
export var kAudioQueueErr_InvalidPropertyValue: Swift.Int32
export var kAudioQueueErr_InvalidQueueType: Swift.Int32
export var kAudioQueueErr_InvalidRunState: Swift.Int32
export var kAudioQueueErr_InvalidTapContext: Swift.Int32
export var kAudioQueueErr_InvalidTapType: Swift.Int32
export var kAudioQueueErr_Permissions: Swift.Int32
export var kAudioQueueErr_PrimeTimedOut: Swift.Int32
export var kAudioQueueErr_QueueInvalidated: Swift.Int32
export var kAudioQueueErr_RecordUnderrun: Swift.Int32
export var kAudioQueueErr_TooManyTaps: Swift.Int32
export var kAudioQueueHardwareCodecPolicy_Default: Swift.UInt32
export var kAudioQueueHardwareCodecPolicy_PreferHardware: Swift.UInt32
export var kAudioQueueHardwareCodecPolicy_PreferSoftware: Swift.UInt32
export var kAudioQueueHardwareCodecPolicy_UseHardwareOnly: Swift.UInt32
export var kAudioQueueHardwareCodecPolicy_UseSoftwareOnly: Swift.UInt32
export var kAudioQueueParam_Pan: Swift.UInt32
export var kAudioQueueParam_Pitch: Swift.UInt32
export var kAudioQueueParam_PlayRate: Swift.UInt32
export var kAudioQueueParam_Volume: Swift.UInt32
export var kAudioQueueParam_VolumeRampTime: Swift.UInt32
export var kAudioQueueProperty_ChannelAssignments: Swift.UInt32
export var kAudioQueueProperty_ChannelLayout: Swift.UInt32
export var kAudioQueueProperty_ConverterError: Swift.UInt32
export var kAudioQueueProperty_CurrentDevice: Swift.UInt32
export var kAudioQueueProperty_CurrentLevelMeter: Swift.UInt32
export var kAudioQueueProperty_CurrentLevelMeterDB: Swift.UInt32
export var kAudioQueueProperty_DecodeBufferSizeFrames: Swift.UInt32
export var kAudioQueueProperty_EnableLevelMetering: Swift.UInt32
export var kAudioQueueProperty_EnableTimePitch: Swift.UInt32
export var kAudioQueueProperty_HardwareCodecPolicy: Swift.UInt32
export var kAudioQueueProperty_IsRunning: Swift.UInt32
export var kAudioQueueProperty_MagicCookie: Swift.UInt32
export var kAudioQueueProperty_MaximumOutputPacketSize: Swift.UInt32
export var kAudioQueueProperty_StreamDescription: Swift.UInt32
export var kAudioQueueProperty_TimePitchAlgorithm: Swift.UInt32
export var kAudioQueueProperty_TimePitchBypass: Swift.UInt32
export var kAudioQueueTimePitchAlgorithm_LowQualityZeroLatency: Swift.UInt32
export var kAudioQueueTimePitchAlgorithm_Spectral: Swift.UInt32
export var kAudioQueueTimePitchAlgorithm_TimeDomain: Swift.UInt32
export var kAudioQueueTimePitchAlgorithm_Varispeed: Swift.UInt32
export var kAudioServicesBadPropertySizeError: Swift.Int32
export var kAudioServicesBadSpecifierSizeError: Swift.Int32
export var kAudioServicesNoError: Swift.Int32
export var kAudioServicesNoHardwareError: Swift.Int
export var kAudioServicesPropertyCompletePlaybackIfAppDies: Swift.UInt32
export var kAudioServicesPropertyIsUISound: Swift.UInt32
export var kAudioServicesSystemSoundClientTimedOutError: Swift.Int32
export var kAudioServicesSystemSoundExceededMaximumDurationError: Swift.Int32
export var kAudioServicesSystemSoundUnspecifiedError: Swift.Int32
export var kAudioServicesUnsupportedPropertyError: Swift.Int32
export var kAudioSessionAlreadyInitialized: Swift.Int
export var kAudioSessionBadPropertySizeError: Swift.Int
export var kAudioSessionBeginInterruption: Swift.Int
export var kAudioSessionCategory_AmbientSound: Swift.Int
export var kAudioSessionCategory_AudioProcessing: Swift.Int
export var kAudioSessionCategory_LiveAudio: Swift.Int
export var kAudioSessionCategory_MediaPlayback: Swift.Int
export var kAudioSessionCategory_PlayAndRecord: Swift.Int
export var kAudioSessionCategory_RecordAudio: Swift.Int
export var kAudioSessionCategory_SoloAmbientSound: Swift.Int
export var kAudioSessionCategory_UserInterfaceSoundEffects: Swift.Int
export var kAudioSessionEndInterruption: Swift.Int
export var kAudioSessionIncompatibleCategory: Swift.Int
export var kAudioSessionInitializationError: Swift.Int
export var kAudioSessionInterruptionType_ShouldNotResume: Swift.Int
export var kAudioSessionInterruptionType_ShouldResume: Swift.Int
export var kAudioSessionMode_Default: Swift.Int
export var kAudioSessionMode_GameChat: Swift.Int
export var kAudioSessionMode_Measurement: Swift.Int
export var kAudioSessionMode_VideoRecording: Swift.Int
export var kAudioSessionMode_VoiceChat: Swift.Int
export var kAudioSessionNoCategorySet: Swift.Int
export var kAudioSessionNoError: Swift.Int
export var kAudioSessionNotActiveError: Swift.Int
export var kAudioSessionNotInitialized: Swift.Int
export var kAudioSessionOverrideAudioRoute_None: Swift.Int
export var kAudioSessionOverrideAudioRoute_Speaker: Swift.Int
export var kAudioSessionProperty_AudioCategory: Swift.Int
export var kAudioSessionProperty_AudioInputAvailable: Swift.Int
export var kAudioSessionProperty_AudioRoute: Swift.Int
export var kAudioSessionProperty_AudioRouteChange: Swift.Int
export var kAudioSessionProperty_AudioRouteDescription: Swift.Int
export var kAudioSessionProperty_CurrentHardwareIOBufferDuration: Swift.Int
export var kAudioSessionProperty_CurrentHardwareInputLatency: Swift.Int
export var kAudioSessionProperty_CurrentHardwareInputNumberChannels: Swift.Int
export var kAudioSessionProperty_CurrentHardwareOutputLatency: Swift.Int
export var kAudioSessionProperty_CurrentHardwareOutputNumberChannels: Swift.Int
export var kAudioSessionProperty_CurrentHardwareOutputVolume: Swift.Int
export var kAudioSessionProperty_CurrentHardwareSampleRate: Swift.Int
export var kAudioSessionProperty_InputGainAvailable: Swift.Int
export var kAudioSessionProperty_InputGainScalar: Swift.Int
export var kAudioSessionProperty_InputSource: Swift.Int
export var kAudioSessionProperty_InputSources: Swift.Int
export var kAudioSessionProperty_InterruptionType: Swift.Int
export var kAudioSessionProperty_Mode: Swift.Int
export var kAudioSessionProperty_OtherAudioIsPlaying: Swift.Int
export var kAudioSessionProperty_OtherMixableAudioShouldDuck: Swift.Int
export var kAudioSessionProperty_OutputDestination: Swift.Int
export var kAudioSessionProperty_OutputDestinations: Swift.Int
export var kAudioSessionProperty_OverrideAudioRoute: Swift.Int
export var kAudioSessionProperty_OverrideCategoryDefaultToSpeaker: Swift.Int
export var kAudioSessionProperty_OverrideCategoryEnableBluetoothInput: Swift.Int
export var kAudioSessionProperty_OverrideCategoryMixWithOthers: Swift.Int
export var kAudioSessionProperty_PreferredHardwareIOBufferDuration: Swift.Int
export var kAudioSessionProperty_PreferredHardwareSampleRate: Swift.Int
export var kAudioSessionProperty_ServerDied: Swift.Int
export var kAudioSessionRouteChangeReason_CategoryChange: Swift.Int
export var kAudioSessionRouteChangeReason_NewDeviceAvailable: Swift.Int
export var kAudioSessionRouteChangeReason_NoSuitableRouteForCategory: Swift.Int
export var kAudioSessionRouteChangeReason_OldDeviceUnavailable: Swift.Int
export var kAudioSessionRouteChangeReason_Override: Swift.Int
export var kAudioSessionRouteChangeReason_RouteConfigurationChange: Swift.Int
export var kAudioSessionRouteChangeReason_Unknown: Swift.Int
export var kAudioSessionRouteChangeReason_WakeFromSleep: Swift.Int
export var kAudioSessionSetActiveFlag_NotifyOthersOnDeactivation: Swift.Int
export var kAudioSessionUnspecifiedError: Swift.Int
export var kAudioSessionUnsupportedPropertyError: Swift.Int
export var kAudioToolboxErr_CannotDoInCurrentContext: Swift.Int32
export var kAudioToolboxErr_EndOfTrack: Swift.Int32
export var kAudioToolboxErr_IllegalTrackDestination: Swift.Int32
export var kAudioToolboxErr_InvalidEventType: Swift.Int32
export var kAudioToolboxErr_InvalidPlayerState: Swift.Int32
export var kAudioToolboxErr_InvalidSequenceType: Swift.Int32
export var kAudioToolboxErr_NoSequence: Swift.Int32
export var kAudioToolboxErr_StartOfTrack: Swift.Int32
export var kAudioToolboxErr_TrackIndexError: Swift.Int32
export var kAudioToolboxErr_TrackNotFound: Swift.Int32
export var kAudioToolboxError_NoTrackDestination: Swift.Int32
export var kAudioUnitAddPropertyListenerSelect: Swift.Int
export var kAudioUnitAddRenderNotifySelect: Swift.Int
export var kAudioUnitClumpID_System: Swift.Int
export var kAudioUnitComplexRenderSelect: Swift.Int
export var kAudioUnitErr_CannotDoInCurrentContext: Swift.Int32
export var kAudioUnitErr_ExtensionNotFound: Swift.Int32
export var kAudioUnitErr_FailedInitialization: Swift.Int32
export var kAudioUnitErr_FileNotSpecified: Swift.Int32
export var kAudioUnitErr_FormatNotSupported: Swift.Int32
export var kAudioUnitErr_IllegalInstrument: Swift.Int32
export var kAudioUnitErr_Initialized: Swift.Int32
export var kAudioUnitErr_InstrumentTypeNotFound: Swift.Int32
export var kAudioUnitErr_InvalidElement: Swift.Int32
export var kAudioUnitErr_InvalidFile: Swift.Int32
export var kAudioUnitErr_InvalidFilePath: Swift.Int32
export var kAudioUnitErr_InvalidOfflineRender: Swift.Int32
export var kAudioUnitErr_InvalidParameter: Swift.Int32
export var kAudioUnitErr_InvalidParameterValue: Swift.Int32
export var kAudioUnitErr_InvalidProperty: Swift.Int32
export var kAudioUnitErr_InvalidPropertyValue: Swift.Int32
export var kAudioUnitErr_InvalidScope: Swift.Int32
export var kAudioUnitErr_MIDIOutputBufferFull: Swift.Int32
export var kAudioUnitErr_MissingKey: Swift.Int32
export var kAudioUnitErr_NoConnection: Swift.Int32
export var kAudioUnitErr_PropertyNotInUse: Swift.Int32
export var kAudioUnitErr_PropertyNotWritable: Swift.Int32
export var kAudioUnitErr_RenderTimeout: Swift.Int32
export var kAudioUnitErr_TooManyFramesToProcess: Swift.Int32
export var kAudioUnitErr_Unauthorized: Swift.Int32
export var kAudioUnitErr_Uninitialized: Swift.Int32
export var kAudioUnitErr_UnknownFileType: Swift.Int32
export var kAudioUnitGetParameterSelect: Swift.Int
export var kAudioUnitGetPropertyInfoSelect: Swift.Int
export var kAudioUnitGetPropertySelect: Swift.Int
export var kAudioUnitInitializeSelect: Swift.Int
export var kAudioUnitManufacturer_Apple: Swift.UInt32
export var kAudioUnitParameterName_Full: Swift.Int
export var kAudioUnitProcessMultipleSelect: Swift.Int
export var kAudioUnitProcessSelect: Swift.Int
export var kAudioUnitProperty_3DMixerAttenuationCurve: Swift.UInt32
export var kAudioUnitProperty_3DMixerDistanceAtten: Swift.UInt32
export var kAudioUnitProperty_3DMixerDistanceParams: Swift.UInt32
export var kAudioUnitProperty_3DMixerRenderingFlags: Swift.UInt32
export var kAudioUnitProperty_AudioChannelLayout: Swift.UInt32
export var kAudioUnitProperty_AudioUnitMIDIProtocol: Swift.UInt32
export var kAudioUnitProperty_BypassEffect: Swift.UInt32
export var kAudioUnitProperty_CPULoad: Swift.UInt32
export var kAudioUnitProperty_ClassInfo: Swift.UInt32
export var kAudioUnitProperty_ClassInfoFromDocument: Swift.UInt32
export var kAudioUnitProperty_ContextName: Swift.UInt32
export var kAudioUnitProperty_CurrentPlayTime: Swift.UInt32
export var kAudioUnitProperty_DeferredRendererExtraLatency: Swift.UInt32
export var kAudioUnitProperty_DeferredRendererPullSize: Swift.UInt32
export var kAudioUnitProperty_DeferredRendererWaitFrames: Swift.UInt32
export var kAudioUnitProperty_DependentParameters: Swift.UInt32
export var kAudioUnitProperty_DopplerShift: Swift.UInt32
export var kAudioUnitProperty_ElementCount: Swift.UInt32
export var kAudioUnitProperty_ElementName: Swift.UInt32
export var kAudioUnitProperty_FactoryPresets: Swift.UInt32
export var kAudioUnitProperty_FrequencyResponse: Swift.UInt32
export var kAudioUnitProperty_HostCallbacks: Swift.UInt32
export var kAudioUnitProperty_HostMIDIProtocol: Swift.UInt32
export var kAudioUnitProperty_InPlaceProcessing: Swift.UInt32
export var kAudioUnitProperty_InputAnchorTimeStamp: Swift.UInt32
export var kAudioUnitProperty_InputSamplesInOutput: Swift.UInt32
export var kAudioUnitProperty_IsInterAppConnected: Swift.UInt32
export var kAudioUnitProperty_LastRenderError: Swift.UInt32
export var kAudioUnitProperty_LastRenderSampleTime: Swift.UInt32
export var kAudioUnitProperty_Latency: Swift.UInt32
export var kAudioUnitProperty_LoadedOutOfProcess: Swift.UInt32
export var kAudioUnitProperty_MIDIOutputBufferSizeHint: Swift.UInt32
export var kAudioUnitProperty_MIDIOutputCallback: Swift.UInt32
export var kAudioUnitProperty_MIDIOutputCallbackInfo: Swift.UInt32
export var kAudioUnitProperty_MIDIOutputEventListCallback: Swift.UInt32
export var kAudioUnitProperty_MakeConnection: Swift.UInt32
export var kAudioUnitProperty_MatrixDimensions: Swift.UInt32
export var kAudioUnitProperty_MatrixLevels: Swift.UInt32
export var kAudioUnitProperty_MaximumFramesPerSlice: Swift.UInt32
export var kAudioUnitProperty_MeterClipping: Swift.UInt32
export var kAudioUnitProperty_MeteringMode: Swift.UInt32
export var kAudioUnitProperty_NickName: Swift.UInt32
export var kAudioUnitProperty_OfflineRender: Swift.UInt32
export var kAudioUnitProperty_ParameterClumpName: Swift.UInt32
export var kAudioUnitProperty_ParameterHistoryInfo: Swift.UInt32
export var kAudioUnitProperty_ParameterIDName: Swift.UInt32
export var kAudioUnitProperty_ParameterInfo: Swift.UInt32
export var kAudioUnitProperty_ParameterList: Swift.UInt32
export var kAudioUnitProperty_ParameterStringFromValue: Swift.UInt32
export var kAudioUnitProperty_ParameterValueFromString: Swift.UInt32
export var kAudioUnitProperty_ParameterValueStrings: Swift.UInt32
export var kAudioUnitProperty_ParametersForOverview: Swift.UInt32
export var kAudioUnitProperty_PeerURL: Swift.UInt32
export var kAudioUnitProperty_PresentPreset: Swift.UInt32
export var kAudioUnitProperty_PresentationLatency: Swift.UInt32
export var kAudioUnitProperty_RemoteControlEventListener: Swift.UInt32
export var kAudioUnitProperty_RenderQuality: Swift.UInt32
export var kAudioUnitProperty_RequestViewController: Swift.UInt32
export var kAudioUnitProperty_ReverbPreset: Swift.UInt32
export var kAudioUnitProperty_ReverbRoomType: Swift.UInt32
export var kAudioUnitProperty_SampleRate: Swift.UInt32
export var kAudioUnitProperty_SampleRateConverterComplexity: Swift.UInt32
export var kAudioUnitProperty_ScheduleAudioSlice: Swift.UInt32
export var kAudioUnitProperty_ScheduleStartTimeStamp: Swift.UInt32
export var kAudioUnitProperty_ScheduledFileBufferSizeFrames: Swift.UInt32
export var kAudioUnitProperty_ScheduledFileIDs: Swift.UInt32
export var kAudioUnitProperty_ScheduledFileNumberBuffers: Swift.UInt32
export var kAudioUnitProperty_ScheduledFilePrime: Swift.UInt32
export var kAudioUnitProperty_ScheduledFileRegion: Swift.UInt32
export var kAudioUnitProperty_SetRenderCallback: Swift.UInt32
export var kAudioUnitProperty_ShouldAllocateBuffer: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerAttenuationCurve: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerDistanceParams: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerOutputType: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerPointSourceInHeadMode: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerRenderingFlags: Swift.UInt32
export var kAudioUnitProperty_SpatialMixerSourceMode: Swift.UInt32
export var kAudioUnitProperty_SpatializationAlgorithm: Swift.UInt32
export var kAudioUnitProperty_StreamFormat: Swift.UInt32
export var kAudioUnitProperty_SupportedChannelLayoutTags: Swift.UInt32
export var kAudioUnitProperty_SupportedNumChannels: Swift.UInt32
export var kAudioUnitProperty_SupportsMPE: Swift.UInt32
export var kAudioUnitProperty_TailTime: Swift.UInt32
export var kAudioUnitProperty_UsesInternalReverb: Swift.UInt32
export var kAudioUnitRange: Swift.Int
export var kAudioUnitRemovePropertyListenerSelect: Swift.Int
export var kAudioUnitRemovePropertyListenerWithUserDataSelect: Swift.Int
export var kAudioUnitRemoveRenderNotifySelect: Swift.Int
export var kAudioUnitRenderSelect: Swift.Int
export var kAudioUnitResetSelect: Swift.Int
export var kAudioUnitSampleRateConverterComplexity_Linear: Swift.UInt32
export var kAudioUnitSampleRateConverterComplexity_Mastering: Swift.UInt32
export var kAudioUnitSampleRateConverterComplexity_Normal: Swift.UInt32
export var kAudioUnitScheduleParametersSelect: Swift.Int
export var kAudioUnitScope_Global: Swift.UInt32
export var kAudioUnitScope_Group: Swift.UInt32
export var kAudioUnitScope_Input: Swift.UInt32
export var kAudioUnitScope_Layer: Swift.UInt32
export var kAudioUnitScope_LayerItem: Swift.UInt32
export var kAudioUnitScope_Note: Swift.UInt32
export var kAudioUnitScope_Output: Swift.UInt32
export var kAudioUnitScope_Part: Swift.UInt32
export var kAudioUnitSetParameterSelect: Swift.Int
export var kAudioUnitSetPropertySelect: Swift.Int
export var kAudioUnitSubType_AU3DMixerEmbedded: Swift.UInt32
export var kAudioUnitSubType_AUConverter: Swift.UInt32
export var kAudioUnitSubType_AUSoundIsolation: Swift.UInt32
export var kAudioUnitSubType_AUiPodEQ: Swift.UInt32
export var kAudioUnitSubType_AUiPodTime: Swift.UInt32
export var kAudioUnitSubType_AUiPodTimeOther: Swift.UInt32
export var kAudioUnitSubType_AudioFilePlayer: Swift.UInt32
export var kAudioUnitSubType_BandPassFilter: Swift.UInt32
export var kAudioUnitSubType_DeferredRenderer: Swift.UInt32
export var kAudioUnitSubType_Delay: Swift.UInt32
export var kAudioUnitSubType_Distortion: Swift.UInt32
export var kAudioUnitSubType_DynamicsProcessor: Swift.UInt32
export var kAudioUnitSubType_GenericOutput: Swift.UInt32
export var kAudioUnitSubType_HighPassFilter: Swift.UInt32
export var kAudioUnitSubType_HighShelfFilter: Swift.UInt32
export var kAudioUnitSubType_LowPassFilter: Swift.UInt32
export var kAudioUnitSubType_LowShelfFilter: Swift.UInt32
export var kAudioUnitSubType_MIDISynth: Swift.UInt32
export var kAudioUnitSubType_MatrixMixer: Swift.UInt32
export var kAudioUnitSubType_Merger: Swift.UInt32
export var kAudioUnitSubType_MultiChannelMixer: Swift.UInt32
export var kAudioUnitSubType_MultiSplitter: Swift.UInt32
export var kAudioUnitSubType_NBandEQ: Swift.UInt32
export var kAudioUnitSubType_NewTimePitch: Swift.UInt32
export var kAudioUnitSubType_ParametricEQ: Swift.UInt32
export var kAudioUnitSubType_PeakLimiter: Swift.UInt32
export var kAudioUnitSubType_RemoteIO: Swift.UInt32
export var kAudioUnitSubType_Reverb2: Swift.UInt32
export var kAudioUnitSubType_RoundTripAAC: Swift.UInt32
export var kAudioUnitSubType_SampleDelay: Swift.UInt32
export var kAudioUnitSubType_Sampler: Swift.UInt32
export var kAudioUnitSubType_ScheduledSoundPlayer: Swift.UInt32
export var kAudioUnitSubType_SpatialMixer: Swift.UInt32
export var kAudioUnitSubType_Splitter: Swift.UInt32
export var kAudioUnitSubType_TimePitch: Swift.UInt32
export var kAudioUnitSubType_Varispeed: Swift.UInt32
export var kAudioUnitSubType_VoiceProcessingIO: Swift.UInt32
export var kAudioUnitType_Effect: Swift.UInt32
export var kAudioUnitType_FormatConverter: Swift.UInt32
export var kAudioUnitType_Generator: Swift.UInt32
export var kAudioUnitType_MIDIProcessor: Swift.UInt32
export var kAudioUnitType_Mixer: Swift.UInt32
export var kAudioUnitType_MusicDevice: Swift.UInt32
export var kAudioUnitType_MusicEffect: Swift.UInt32
export var kAudioUnitType_OfflineEffect: Swift.UInt32
export var kAudioUnitType_Output: Swift.UInt32
export var kAudioUnitType_Panner: Swift.UInt32
export var kAudioUnitType_RemoteEffect: Swift.UInt32
export var kAudioUnitType_RemoteGenerator: Swift.UInt32
export var kAudioUnitType_RemoteInstrument: Swift.UInt32
export var kAudioUnitType_RemoteMusicEffect: Swift.UInt32
export var kAudioUnitType_SpeechSynthesizer: Swift.UInt32
export var kAudioUnitUninitializeSelect: Swift.Int
export var kBandpassParam_Bandwidth: Swift.UInt32
export var kBandpassParam_CenterFrequency: Swift.UInt32
export var kCAFMarkerType_EditDestinationBegin: Swift.UInt32
export var kCAFMarkerType_EditDestinationEnd: Swift.UInt32
export var kCAFMarkerType_EditSourceBegin: Swift.UInt32
export var kCAFMarkerType_EditSourceEnd: Swift.UInt32
export var kCAFMarkerType_Generic: Swift.UInt32
export var kCAFMarkerType_Index: Swift.UInt32
export var kCAFMarkerType_KeySignature: Swift.UInt32
export var kCAFMarkerType_ProgramEnd: Swift.UInt32
export var kCAFMarkerType_ProgramStart: Swift.UInt32
export var kCAFMarkerType_RegionEnd: Swift.UInt32
export var kCAFMarkerType_RegionStart: Swift.UInt32
export var kCAFMarkerType_RegionSyncPoint: Swift.UInt32
export var kCAFMarkerType_ReleaseLoopEnd: Swift.UInt32
export var kCAFMarkerType_ReleaseLoopStart: Swift.UInt32
export var kCAFMarkerType_SavedPlayPosition: Swift.UInt32
export var kCAFMarkerType_SelectionEnd: Swift.UInt32
export var kCAFMarkerType_SelectionStart: Swift.UInt32
export var kCAFMarkerType_SustainLoopEnd: Swift.UInt32
export var kCAFMarkerType_SustainLoopStart: Swift.UInt32
export var kCAFMarkerType_Tempo: Swift.UInt32
export var kCAFMarkerType_TimeSignature: Swift.UInt32
export var kCAFMarkerType_TrackEnd: Swift.UInt32
export var kCAFMarkerType_TrackStart: Swift.UInt32
export var kCAF_AudioDataChunkID: Swift.UInt32
export var kCAF_ChannelLayoutChunkID: Swift.UInt32
export var kCAF_EditCommentsChunkID: Swift.UInt32
export var kCAF_FileType: Swift.UInt32
export var kCAF_FileVersion_Initial: Swift.UInt32
export var kCAF_FillerChunkID: Swift.UInt32
export var kCAF_FormatListID: Swift.UInt32
export var kCAF_InfoStringsChunkID: Swift.UInt32
export var kCAF_InstrumentChunkID: Swift.UInt32
export var kCAF_MIDIChunkID: Swift.UInt32
export var kCAF_MagicCookieID: Swift.UInt32
export var kCAF_MarkerChunkID: Swift.UInt32
export var kCAF_OverviewChunkID: Swift.UInt32
export var kCAF_PacketTableChunkID: Swift.UInt32
export var kCAF_PeakChunkID: Swift.UInt32
export var kCAF_RegionChunkID: Swift.UInt32
export var kCAF_SMPTE_TimeType2398: Swift.UInt32
export var kCAF_SMPTE_TimeType24: Swift.UInt32
export var kCAF_SMPTE_TimeType25: Swift.UInt32
export var kCAF_SMPTE_TimeType2997: Swift.UInt32
export var kCAF_SMPTE_TimeType2997Drop: Swift.UInt32
export var kCAF_SMPTE_TimeType30: Swift.UInt32
export var kCAF_SMPTE_TimeType30Drop: Swift.UInt32
export var kCAF_SMPTE_TimeType50: Swift.UInt32
export var kCAF_SMPTE_TimeType5994: Swift.UInt32
export var kCAF_SMPTE_TimeType5994Drop: Swift.UInt32
export var kCAF_SMPTE_TimeType60: Swift.UInt32
export var kCAF_SMPTE_TimeType60Drop: Swift.UInt32
export var kCAF_SMPTE_TimeTypeNone: Swift.UInt32
export var kCAF_StreamDescriptionChunkID: Swift.UInt32
export var kCAF_StringsChunkID: Swift.UInt32
export var kCAF_UMIDChunkID: Swift.UInt32
export var kCAF_UUIDChunkID: Swift.UInt32
export var kCAF_iXMLChunkID: Swift.UInt32
export var kConverterPrimeMethod_None: Swift.UInt32
export var kConverterPrimeMethod_Normal: Swift.UInt32
export var kConverterPrimeMethod_Pre: Swift.UInt32
export var kDelayParam_DelayTime: Swift.UInt32
export var kDelayParam_Feedback: Swift.UInt32
export var kDelayParam_LopassCutoff: Swift.UInt32
export var kDelayParam_WetDryMix: Swift.UInt32
export var kDistortionParam_CubicTerm: Swift.UInt32
export var kDistortionParam_Decay: Swift.UInt32
export var kDistortionParam_Decimation: Swift.UInt32
export var kDistortionParam_DecimationMix: Swift.UInt32
export var kDistortionParam_Delay: Swift.UInt32
export var kDistortionParam_DelayMix: Swift.UInt32
export var kDistortionParam_FinalMix: Swift.UInt32
export var kDistortionParam_LinearTerm: Swift.UInt32
export var kDistortionParam_PolynomialMix: Swift.UInt32
export var kDistortionParam_RingModBalance: Swift.UInt32
export var kDistortionParam_RingModFreq1: Swift.UInt32
export var kDistortionParam_RingModFreq2: Swift.UInt32
export var kDistortionParam_RingModMix: Swift.UInt32
export var kDistortionParam_Rounding: Swift.UInt32
export var kDistortionParam_SoftClipGain: Swift.UInt32
export var kDistortionParam_SquaredTerm: Swift.UInt32
export var kDynamicRangeControlMode_Heavy: Swift.UInt32
export var kDynamicRangeControlMode_Light: Swift.UInt32
export var kDynamicRangeControlMode_None: Swift.UInt32
export var kDynamicsProcessorParam_AttackTime: Swift.UInt32
export var kDynamicsProcessorParam_CompressionAmount: Swift.UInt32
export var kDynamicsProcessorParam_ExpansionRatio: Swift.UInt32
export var kDynamicsProcessorParam_ExpansionThreshold: Swift.UInt32
export var kDynamicsProcessorParam_HeadRoom: Swift.UInt32
export var kDynamicsProcessorParam_InputAmplitude: Swift.UInt32
export var kDynamicsProcessorParam_OutputAmplitude: Swift.UInt32
export var kDynamicsProcessorParam_OverallGain: Swift.UInt32
export var kDynamicsProcessorParam_ReleaseTime: Swift.UInt32
export var kDynamicsProcessorParam_Threshold: Swift.UInt32
export var kExtAudioFileError_AsyncWriteBufferOverflow: Swift.Int32
export var kExtAudioFileError_AsyncWriteTooLarge: Swift.Int32
export var kExtAudioFileError_CodecUnavailableInputConsumed: Swift.Int32
export var kExtAudioFileError_CodecUnavailableInputNotConsumed: Swift.Int32
export var kExtAudioFileError_InvalidChannelMap: Swift.Int32
export var kExtAudioFileError_InvalidDataFormat: Swift.Int32
export var kExtAudioFileError_InvalidOperationOrder: Swift.Int32
export var kExtAudioFileError_InvalidProperty: Swift.Int32
export var kExtAudioFileError_InvalidPropertySize: Swift.Int32
export var kExtAudioFileError_InvalidSeek: Swift.Int32
export var kExtAudioFileError_MaxPacketSizeUnknown: Swift.Int32
export var kExtAudioFileError_NonPCMClientFormat: Swift.Int32
export var kExtAudioFilePacketTableInfoOverride_UseFileValue: Swift.Int32
export var kExtAudioFilePacketTableInfoOverride_UseFileValueIfValid: Swift.Int32
export var kExtAudioFileProperty_AudioConverter: Swift.UInt32
export var kExtAudioFileProperty_AudioFile: Swift.UInt32
export var kExtAudioFileProperty_ClientChannelLayout: Swift.UInt32
export var kExtAudioFileProperty_ClientDataFormat: Swift.UInt32
export var kExtAudioFileProperty_ClientMaxPacketSize: Swift.UInt32
export var kExtAudioFileProperty_CodecManufacturer: Swift.UInt32
export var kExtAudioFileProperty_ConverterConfig: Swift.UInt32
export var kExtAudioFileProperty_FileChannelLayout: Swift.UInt32
export var kExtAudioFileProperty_FileDataFormat: Swift.UInt32
export var kExtAudioFileProperty_FileLengthFrames: Swift.UInt32
export var kExtAudioFileProperty_FileMaxPacketSize: Swift.UInt32
export var kExtAudioFileProperty_IOBuffer: Swift.UInt32
export var kExtAudioFileProperty_IOBufferSizeBytes: Swift.UInt32
export var kExtAudioFileProperty_PacketTable: Swift.UInt32
export var kHALOutputParam_Volume: Swift.UInt32
export var kHighShelfParam_CutOffFrequency: Swift.UInt32
export var kHighShelfParam_Gain: Swift.UInt32
export var kHintAdvanced: Swift.UInt32
export var kHintBasic: Swift.UInt32
export var kHintHidden: Swift.UInt32
export var kHipassParam_CutoffFrequency: Swift.UInt32
export var kHipassParam_Resonance: Swift.UInt32
export var kInstrumentType_AUPreset: Swift.Int
export var kInstrumentType_Audiofile: Swift.Int
export var kInstrumentType_DLSPreset: Swift.Int
export var kInstrumentType_EXS24: Swift.Int
export var kInstrumentType_SF2Preset: Swift.Int
export var kLimiterParam_AttackTime: Swift.UInt32
export var kLimiterParam_DecayTime: Swift.UInt32
export var kLimiterParam_PreGain: Swift.UInt32
export var kLowPassParam_CutoffFrequency: Swift.UInt32
export var kLowPassParam_Resonance: Swift.UInt32
export var kMatrixMixerParam_Enable: Swift.UInt32
export var kMatrixMixerParam_PostAveragePower: Swift.UInt32
export var kMatrixMixerParam_PostAveragePowerLinear: Swift.UInt32
export var kMatrixMixerParam_PostPeakHoldLevel: Swift.UInt32
export var kMatrixMixerParam_PostPeakHoldLevelLinear: Swift.UInt32
export var kMatrixMixerParam_PreAveragePower: Swift.UInt32
export var kMatrixMixerParam_PreAveragePowerLinear: Swift.UInt32
export var kMatrixMixerParam_PrePeakHoldLevel: Swift.UInt32
export var kMatrixMixerParam_PrePeakHoldLevelLinear: Swift.UInt32
export var kMatrixMixerParam_Volume: Swift.UInt32
export var kMultiChannelMixerParam_Enable: Swift.UInt32
export var kMultiChannelMixerParam_Pan: Swift.UInt32
export var kMultiChannelMixerParam_PostAveragePower: Swift.UInt32
export var kMultiChannelMixerParam_PostPeakHoldLevel: Swift.UInt32
export var kMultiChannelMixerParam_PreAveragePower: Swift.UInt32
export var kMultiChannelMixerParam_PrePeakHoldLevel: Swift.UInt32
export var kMultiChannelMixerParam_Volume: Swift.UInt32
export var kMusicDeviceMIDIEventListSelect: Swift.Int
export var kMusicDeviceMIDIEventSelect: Swift.Int
export var kMusicDevicePrepareInstrumentSelect: Swift.Int
export var kMusicDeviceProperty_BankName: Swift.UInt32
export var kMusicDeviceProperty_InstrumentCount: Swift.UInt32
export var kMusicDeviceProperty_InstrumentName: Swift.UInt32
export var kMusicDeviceProperty_InstrumentNumber: Swift.UInt32
export var kMusicDeviceProperty_SoundBankURL: Swift.UInt32
export var kMusicDeviceRange: Swift.Int
export var kMusicDeviceReleaseInstrumentSelect: Swift.Int
export var kMusicDeviceStartNoteSelect: Swift.Int
export var kMusicDeviceStopNoteSelect: Swift.Int
export var kMusicDeviceSysExSelect: Swift.Int
export var kMusicEventType_AUPreset: Swift.UInt32
export var kMusicEventType_ExtendedNote: Swift.UInt32
export var kMusicEventType_ExtendedTempo: Swift.UInt32
export var kMusicEventType_MIDIChannelMessage: Swift.UInt32
export var kMusicEventType_MIDINoteMessage: Swift.UInt32
export var kMusicEventType_MIDIRawData: Swift.UInt32
export var kMusicEventType_Meta: Swift.UInt32
export var kMusicEventType_NULL: Swift.UInt32
export var kMusicEventType_Parameter: Swift.UInt32
export var kMusicEventType_User: Swift.UInt32
export var kMusicNoteEvent_Unused: Swift.UInt32
export var kMusicNoteEvent_UseGroupInstrument: Swift.UInt32
export var kNewTimePitchParam_EnablePeakLocking: Swift.UInt32
export var kNewTimePitchParam_EnableSpectralCoherence: Swift.UInt32
export var kNewTimePitchParam_EnableTransientPreservation: Swift.UInt32
export var kNewTimePitchParam_Overlap: Swift.UInt32
export var kNewTimePitchParam_Pitch: Swift.UInt32
export var kNewTimePitchParam_Rate: Swift.UInt32
export var kNewTimePitchParam_Smoothness: Swift.UInt32
export var kNumAUNBandEQFilterTypes: Swift.Int
export var kNumberOfResponseFrequencies: Swift.Int
export var kParametricEQParam_CenterFreq: Swift.UInt32
export var kParametricEQParam_Gain: Swift.UInt32
export var kParametricEQParam_Q: Swift.UInt32
export var kProgramTargetLevel_Minus20dB: Swift.UInt32
export var kProgramTargetLevel_Minus23dB: Swift.UInt32
export var kProgramTargetLevel_Minus31dB: Swift.UInt32
export var kProgramTargetLevel_None: Swift.UInt32
export var kRandomParam_BoundA: Swift.UInt32
export var kRandomParam_BoundB: Swift.UInt32
export var kRandomParam_Curve: Swift.UInt32
export var kRenderQuality_High: Swift.Int
export var kRenderQuality_Low: Swift.Int
export var kRenderQuality_Max: Swift.Int
export var kRenderQuality_Medium: Swift.Int
export var kRenderQuality_Min: Swift.Int
export var kReverb2Param_DecayTimeAt0Hz: Swift.UInt32
export var kReverb2Param_DecayTimeAtNyquist: Swift.UInt32
export var kReverb2Param_DryWetMix: Swift.UInt32
export var kReverb2Param_Gain: Swift.UInt32
export var kReverb2Param_MaxDelayTime: Swift.UInt32
export var kReverb2Param_MinDelayTime: Swift.UInt32
export var kReverb2Param_RandomizeReflections: Swift.UInt32
export var kReverbParam_FilterBandwidth: Swift.UInt32
export var kReverbParam_FilterEnable: Swift.UInt32
export var kReverbParam_FilterFrequency: Swift.UInt32
export var kReverbParam_FilterGain: Swift.UInt32
export var kReverbParam_FilterType: Swift.UInt32
export var kRoundTripAACParam_EncodingStrategy: Swift.UInt32
export var kRoundTripAACParam_Format: Swift.UInt32
export var kRoundTripAACParam_RateOrQuality: Swift.UInt32
export var kSampleDelayParam_DelayFrames: Swift.UInt32
export var kSequenceTrackProperty_AutomatedParameters: Swift.UInt32
export var kSequenceTrackProperty_LoopInfo: Swift.UInt32
export var kSequenceTrackProperty_MuteStatus: Swift.UInt32
export var kSequenceTrackProperty_OffsetTime: Swift.UInt32
export var kSequenceTrackProperty_SoloStatus: Swift.UInt32
export var kSequenceTrackProperty_TimeResolution: Swift.UInt32
export var kSequenceTrackProperty_TrackLength: Swift.UInt32
export var kSpatialMixerParam_Azimuth: Swift.UInt32
export var kSpatialMixerParam_Distance: Swift.UInt32
export var kSpatialMixerParam_Elevation: Swift.UInt32
export var kSpatialMixerParam_Enable: Swift.UInt32
export var kSpatialMixerParam_Gain: Swift.UInt32
export var kSpatialMixerParam_GlobalReverbGain: Swift.UInt32
export var kSpatialMixerParam_HeadPitch: Swift.UInt32
export var kSpatialMixerParam_HeadRoll: Swift.UInt32
export var kSpatialMixerParam_HeadYaw: Swift.UInt32
export var kSpatialMixerParam_MaxGain: Swift.UInt32
export var kSpatialMixerParam_MinGain: Swift.UInt32
export var kSpatialMixerParam_ObstructionAttenuation: Swift.UInt32
export var kSpatialMixerParam_OcclusionAttenuation: Swift.UInt32
export var kSpatialMixerParam_PlaybackRate: Swift.UInt32
export var kSpatialMixerParam_ReverbBlend: Swift.UInt32
export var kSystemSoundID_Vibrate: Swift.UInt32
export var kTimePitchParam_EffectBlend: Swift.UInt32
export var kTimePitchParam_Pitch: Swift.UInt32
export var kTimePitchParam_Rate: Swift.UInt32
export var kVarispeedParam_PlaybackCents: Swift.UInt32
export var kVarispeedParam_PlaybackRate: Swift.UInt32
export var AUDIO_TOOLBOX_VERSION: Swift.Int32
export var AUDIO_UNIT_VERSION: Swift.Int32
export var AU_SUPPORT_INTERAPP_AUDIO: Swift.Int32
export var kAFInfoDictionary_Album: Swift.String
export var kAFInfoDictionary_ApproximateDurationInSeconds: Swift.String
export var kAFInfoDictionary_Artist: Swift.String
export var kAFInfoDictionary_ChannelLayout: Swift.String
export var kAFInfoDictionary_Comments: Swift.String
export var kAFInfoDictionary_Composer: Swift.String
export var kAFInfoDictionary_Copyright: Swift.String
export var kAFInfoDictionary_EncodingApplication: Swift.String
export var kAFInfoDictionary_Genre: Swift.String
export var kAFInfoDictionary_ISRC: Swift.String
export var kAFInfoDictionary_KeySignature: Swift.String
export var kAFInfoDictionary_Lyricist: Swift.String
export var kAFInfoDictionary_NominalBitRate: Swift.String
export var kAFInfoDictionary_RecordedDate: Swift.String
export var kAFInfoDictionary_SourceBitDepth: Swift.String
export var kAFInfoDictionary_SourceEncoder: Swift.String
export var kAFInfoDictionary_SubTitle: Swift.String
export var kAFInfoDictionary_Tempo: Swift.String
export var kAFInfoDictionary_TimeSignature: Swift.String
export var kAFInfoDictionary_Title: Swift.String
export var kAFInfoDictionary_TrackNumber: Swift.String
export var kAFInfoDictionary_Year: Swift.String
export var kAUPresetCPULoadKey: Swift.String
export var kAUPresetDataKey: Swift.String
export var kAUPresetElementNameKey: Swift.String
export var kAUPresetExternalFileRefs: Swift.String
export var kAUPresetManufacturerKey: Swift.String
export var kAUPresetNameKey: Swift.String
export var kAUPresetNumberKey: Swift.String
export var kAUPresetPartKey: Swift.String
export var kAUPresetRenderQualityKey: Swift.String
export var kAUPresetSubtypeKey: Swift.String
export var kAUPresetTypeKey: Swift.String
export var kAUPresetVersionKey: Swift.String
export var kAudioComponentConfigurationInfo_ValidationResult: Swift.String
export var kAudioComponentValidationParameter_ForceValidation: Swift.String
export var kAudioComponentValidationParameter_LoadOutOfProcess: Swift.String
export var kAudioComponentValidationParameter_TimeOut: Swift.String
export var kAudioSession_AudioRouteChangeKey_OldRoute: Swift.String
export var kAudioSession_AudioRouteChangeKey_Reason: Swift.String
export var kAudioSettings_AvailableValues: Swift.String
export var kAudioSettings_CurrentValue: Swift.String
export var kAudioSettings_Hint: Swift.String
export var kAudioSettings_LimitedValues: Swift.String
export var kAudioSettings_Parameters: Swift.String
export var kAudioSettings_SettingKey: Swift.String
export var kAudioSettings_SettingName: Swift.String
export var kAudioSettings_Summary: Swift.String
export var kAudioSettings_TopLevelKey: Swift.String
export var kAudioSettings_Unit: Swift.String
export var kAudioSettings_ValueType: Swift.String
export var kAudioSettings_Version: Swift.String
export var kAudioUnitConfigurationInfo_BusCountWritable: Swift.String
export var kAudioUnitConfigurationInfo_ChannelConfigurations: Swift.String
export var kAudioUnitConfigurationInfo_HasCustomView: Swift.String
export var kAudioUnitConfigurationInfo_IconURL: Swift.String
export var kAudioUnitConfigurationInfo_InitialInputs: Swift.String
export var kAudioUnitConfigurationInfo_InitialOutputs: Swift.String
export var kAudioUnitConfigurationInfo_MIDIProtocol: Swift.String
export var kAudioUnitConfigurationInfo_MigrateFromPlugin: Swift.String
export var kAudioUnitConfigurationInfo_SupportedChannelLayoutTags: Swift.String
export var kInstrumentInfoKey_LSB: Swift.String
export var kInstrumentInfoKey_MSB: Swift.String
export var kInstrumentInfoKey_Name: Swift.String
export var kInstrumentInfoKey_Program: Swift.String
export var kMusicTimeStamp_EndOfTrack: Swift.Double