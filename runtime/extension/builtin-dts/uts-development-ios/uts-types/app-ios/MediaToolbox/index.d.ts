export * from "./MTAudioProcessingTapCallbacks"
export * from "./MTAudioProcessingTap"

import * as MediaToolbox from 'MediaToolbox';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MTAudioProcessingTapCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<MediaToolbox.MTAudioProcessingTapCallbacks>, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MTAudioProcessingTapGetSourceAudio(param1: MediaToolbox.MTAudioProcessingTap, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutablePointer<CoreMedia.CMTimeRange>, param6: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 */
export function MTAudioProcessingTapGetStorage(param1: MediaToolbox.MTAudioProcessingTap): Swift.UnsafeMutableRawPointer;
export function MTAudioProcessingTapGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MTCopyLocalizedNameForMediaSubType(param1: Swift.UInt32, param2: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function MTCopyLocalizedNameForMediaType(param1: Swift.UInt32): CoreFoundation.CFString;
export var kMTAudioProcessingTapCallbacksVersion_0: Swift.Int32
export var kMTAudioProcessingTapCreationFlag_PostEffects: Swift.UInt32
export var kMTAudioProcessingTapCreationFlag_PreEffects: Swift.UInt32
export var kMTAudioProcessingTapFlag_EndOfStream: Swift.UInt32
export var kMTAudioProcessingTapFlag_StartOfStream: Swift.UInt32