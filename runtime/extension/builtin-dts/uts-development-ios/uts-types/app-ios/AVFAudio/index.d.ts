export * from "./_AVBeatRange"
export * from "./AVSpeechUtterance"
export * from "./AVSpeechSynthesizerDelegate"
export * from "./AVSpeechSynthesizer"
export * from "./AVSpeechSynthesisVoiceQuality"
export * from "./AVSpeechSynthesisVoiceGender"
export * from "./AVSpeechSynthesisVoice"
export * from "./AVSpeechSynthesisProviderVoice"
export * from "./AVSpeechSynthesisProviderRequest"
export * from "./AVSpeechSynthesisProviderAudioUnit"
export * from "./AVSpeechSynthesisMarker"
export * from "./AVSpeechBoundary"
export * from "./AVParameterEvent"
export * from "./AVMusicUserEvent"
export * from "./AVMusicTrackLoopCount"
export * from "./AVMusicTrack"
export * from "./AVMusicSequenceLoadOptions"
export * from "./AVMusicEvent"
export * from "./AVMIDISysexEvent"
export * from "./AVMIDIProgramChangeEvent"
export * from "./AVMIDIPolyPressureEvent"
export * from "./AVMIDIPlayer"
export * from "./AVMIDIPitchBendEvent"
export * from "./AVMIDINoteEvent"
export * from "./AVMIDIMetaEvent"
export * from "./AVMIDIControlChangeEvent"
export * from "./AVMIDIChannelPressureEvent"
export * from "./AVMIDIChannelEvent"
export * from "./AVExtendedTempoEvent"
export * from "./AVExtendedNoteOnEvent"
export * from "./AVAudioUnitVarispeed"
export * from "./AVAudioUnitTimePitch"
export * from "./AVAudioUnitTimeEffect"
export * from "./AVAudioUnitSampler"
export * from "./AVAudioUnitReverbPreset"
export * from "./AVAudioUnitReverb"
export * from "./AVAudioUnitMIDIInstrument"
export * from "./AVAudioUnitGenerator"
export * from "./AVAudioUnitEffect"
export * from "./AVAudioUnitEQFilterType"
export * from "./AVAudioUnitEQFilterParameters"
export * from "./AVAudioUnitEQ"
export * from "./AVAudioUnitDistortionPreset"
export * from "./AVAudioUnitDistortion"
export * from "./AVAudioUnitDelay"
export * from "./AVAudioUnitComponentManager"
export * from "./AVAudioUnitComponent"
export * from "./AVAudioUnit"
export * from "./AVAudioTime"
export * from "./AVAudioStereoMixing"
export * from "./AVAudioSourceNode"
export * from "./AVAudioSinkNode"
export * from "./AVAudioSessionRouteDescription"
export * from "./AVAudioSessionPortDescription"
export * from "./AVAudioSessionDataSourceDescription"
export * from "./AVAudioSessionChannelDescription"
export * from "./AVAudioSessionActivationOptions"
export * from "./AVAudioSession"
export * from "./AVAudioSequencer"
export * from "./AVAudioRecorderDelegate"
export * from "./AVAudioRecorder"
export * from "./AVAudioQuality"
export * from "./AVAudioPlayerNodeCompletionCallbackType"
export * from "./AVAudioPlayerNodeBufferOptions"
export * from "./AVAudioPlayerNode"
export * from "./AVAudioPlayerDelegate"
export * from "./AVAudioPlayer"
export * from "./AVAudioPCMBuffer"
export * from "./AVAudioOutputNode"
export * from "./AVAudioNode"
export * from "./AVAudioMixingDestination"
export * from "./AVAudioMixing"
export * from "./AVAudioMixerNode"
export * from "./AVAudioInputNode"
export * from "./AVAudioIONode"
export * from "./AVAudioFormat"
export * from "./AVAudioFile"
export * from "./AVAudioEnvironmentReverbParameters"
export * from "./AVAudioEnvironmentOutputType"
export * from "./AVAudioEnvironmentNode"
export * from "./AVAudioEnvironmentDistanceAttenuationParameters"
export * from "./AVAudioEnvironmentDistanceAttenuationModel"
export * from "./AVAudioEngineManualRenderingStatus"
export * from "./AVAudioEngineManualRenderingMode"
export * from "./AVAudioEngineManualRenderingError"
export * from "./AVAudioEngine"
export * from "./AVAudioConverterPrimeMethod"
export * from "./AVAudioConverterPrimeInfo"
export * from "./AVAudioConverterOutputStatus"
export * from "./AVAudioConverterInputStatus"
export * from "./AVAudioConverter"
export * from "./AVAudioConnectionPoint"
export * from "./AVAudioCompressedBuffer"
export * from "./AVAudioCommonFormat"
export * from "./AVAudioChannelLayout"
export * from "./AVAudioBuffer"
export * from "./AVAudio3DVectorOrientation"
export * from "./AVAudio3DPoint"
export * from "./AVAudio3DMixingSourceMode"
export * from "./AVAudio3DMixingRenderingAlgorithm"
export * from "./AVAudio3DMixingPointSourceInHeadMode"
export * from "./AVAudio3DMixing"
export * from "./AVAudio3DAngularOrientation"
export * from "./AVAUPresetEvent"

import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

export var AVAudioBitRateStrategy_Constant: Swift.String
export var AVAudioBitRateStrategy_LongTermAverage: Swift.String
export var AVAudioBitRateStrategy_Variable: Swift.String
export var AVAudioBitRateStrategy_VariableConstrained: Swift.String
export var AVAudioFileTypeKey: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AVAudioMake3DAngularOrientation(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): AVFAudio.AVAudio3DAngularOrientation;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AVAudioMake3DPoint(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): AVFAudio.AVAudio3DPoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function AVAudioMake3DVector(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): AVFAudio.AVAudio3DPoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AVAudioMake3DVectorOrientation(param1: AVFAudio.AVAudio3DPoint, param2: AVFAudio.AVAudio3DPoint): AVFAudio.AVAudio3DVectorOrientation;
export var AVAudioSessionInterruptionOptionKey: Swift.String
export var AVAudioSessionInterruptionReasonKey: Swift.String
export var AVAudioSessionInterruptionTypeKey: Swift.String
export var AVAudioSessionInterruptionWasSuspendedKey: Swift.String
export var AVAudioSessionRouteChangePreviousRouteKey: Swift.String
export var AVAudioSessionRouteChangeReasonKey: Swift.String
export var AVAudioSessionSilenceSecondaryAudioHintTypeKey: Swift.String
export var AVAudioSessionSpatialAudioEnabledKey: Swift.String
export var AVAudioUnitManufacturerNameApple: Swift.String
export var AVAudioUnitTypeEffect: Swift.String
export var AVAudioUnitTypeFormatConverter: Swift.String
export var AVAudioUnitTypeGenerator: Swift.String
export var AVAudioUnitTypeMIDIProcessor: Swift.String
export var AVAudioUnitTypeMixer: Swift.String
export var AVAudioUnitTypeMusicDevice: Swift.String
export var AVAudioUnitTypeMusicEffect: Swift.String
export var AVAudioUnitTypeOfflineEffect: Swift.String
export var AVAudioUnitTypeOutput: Swift.String
export var AVAudioUnitTypePanner: Swift.String
export var AVChannelLayoutKey: Swift.String
export var AVEncoderAudioQualityForVBRKey: Swift.String
export var AVEncoderAudioQualityKey: Swift.String
export var AVEncoderBitDepthHintKey: Swift.String
export var AVEncoderBitRateKey: Swift.String
export var AVEncoderBitRatePerChannelKey: Swift.String
export var AVEncoderBitRateStrategyKey: Swift.String
export var AVFormatIDKey: Swift.String
export var AVLinearPCMBitDepthKey: Swift.String
export var AVLinearPCMIsBigEndianKey: Swift.String
export var AVLinearPCMIsFloatKey: Swift.String
export var AVLinearPCMIsNonInterleaved: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function AVMakeBeatRange(param1: Swift.Double, param2: Swift.Double): AVFAudio._AVBeatRange;
export var AVNumberOfChannelsKey: Swift.String
export var AVSampleRateConverterAlgorithmKey: Swift.String
export var AVSampleRateConverterAlgorithm_Mastering: Swift.String
export var AVSampleRateConverterAlgorithm_MinimumPhase: Swift.String
export var AVSampleRateConverterAlgorithm_Normal: Swift.String
export var AVSampleRateConverterAudioQualityKey: Swift.String
export var AVSampleRateKey: Swift.String
export var AVSpeechSynthesisIPANotationAttribute: Swift.String
export var AVSpeechSynthesisVoiceIdentifierAlex: Swift.String
export var AVSpeechUtteranceDefaultSpeechRate: Swift.Float
export var AVSpeechUtteranceMaximumSpeechRate: Swift.Float
export var AVSpeechUtteranceMinimumSpeechRate: Swift.Float
export var AVAUDIOENGINE_HAVE_AUAUDIOUNIT: Swift.Int32
export var AVAUDIOENGINE_HAVE_MUSICPLAYER: Swift.Int32
export var AVAUDIOFORMAT_HAVE_CMFORMATDESCRIPTION: Swift.Int32
export var AVAUDIOIONODE_HAVE_AUDIOUNIT: Swift.Int32
export var AVAUDIONODE_HAVE_AUAUDIOUNIT: Swift.Int32
export var AVAUDIOUNITCOMPONENT_HAVE_AUDIOCOMPONENT: Swift.Int32
export var AVAUDIOUNIT_HAVE_AUDIOUNIT: Swift.Int32
export var AVMusicTimeStampEndOfTrack: Swift.Double