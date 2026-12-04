export * from "./CMBlockBufferProtocol"
export * from "./CMAttachmentBearerAttachments"
export * from "./CMAttachmentBearerProtocol"
export * from "./CMSyncProtocol"
export * from "./CMSync"
export * from "./CMVideoDimensions"
export * from "./CMTimebase"
export * from "./CMTimeRoundingMethod"
export * from "./CMTimeRange"
export * from "./CMTimeMapping"
export * from "./CMTimeFlags"
export * from "./CMTimeCodeDescriptionFlavor"
export * from "./CMTime"
export * from "./CMTextDescriptionFlavor"
export * from "./CMSoundDescriptionFlavor"
export * from "./CMSimpleQueue"
export * from "./CMSampleTimingInfo"
export * from "./CMSampleBuffer"
export * from "./CMMetadataDescriptionFlavor"
export * from "./CMMemoryPool"
export * from "./CMImageDescriptionFlavor"
export * from "./CMFormatDescription"
export * from "./CMClosedCaptionDescriptionFlavor"
export * from "./CMClock"
export * from "./CMBufferQueue"
export * from "./CMBufferCallbacks"
export * from "./CMBlockBufferCustomBlockSource"
export * from "./CMBlockBuffer"

import * as Dispatch from 'Dispatch';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreVideo from 'CoreVideo';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel allocator
 * @paramLabel clockOut
 */
export function CMAudioClockCreate(allocator: CoreFoundation.CFAllocator, clockOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel audioFormatDescription
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMAudioFormatDescriptionCopyAsBigEndianSoundDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, audioFormatDescription: CoreMedia.CMFormatDescription, flavor: CoreMedia.CMSoundDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel asbd
 * @paramLabel layoutSize
 * @paramLabel layout
 * @paramLabel magicCookieSize
 * @paramLabel magicCookie
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMAudioFormatDescriptionCreate(allocator: CoreFoundation.CFAllocator, asbd: Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>, layoutSize: Swift.Int, layout: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>, magicCookieSize: Swift.Int, magicCookie: Swift.UnsafeRawPointer, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianSoundDescriptionBlockBuffer
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMAudioFormatDescriptionCreateFromBigEndianSoundDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianSoundDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMSoundDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianSoundDescriptionData
 * @paramLabel size
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMAudioFormatDescriptionCreateFromBigEndianSoundDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianSoundDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, flavor: CoreMedia.CMSoundDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel formatDescriptionArray
 * @paramLabel flags
 * @paramLabel formatDescriptionOut
 */
export function CMAudioFormatDescriptionCreateSummary(allocator: CoreFoundation.CFAllocator, formatDescriptionArray: CoreFoundation.CFArray, flags: Swift.UInt32, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel otherFormatDescription
 * @paramLabel equalityMask
 * @paramLabel equalityMaskOut
 */
export function CMAudioFormatDescriptionEqual(param1: CoreMedia.CMFormatDescription, otherFormatDescription: CoreMedia.CMFormatDescription, equalityMask: Swift.UInt32, equalityMaskOut: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel sizeOut
 */
export function CMAudioFormatDescriptionGetChannelLayout(param1: CoreMedia.CMFormatDescription, sizeOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>;
/**
 * @paramLabel _
 * @paramLabel sizeOut
 */
export function CMAudioFormatDescriptionGetFormatList(param1: CoreMedia.CMFormatDescription, sizeOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafePointer<CoreAudioTypes.AudioFormatListItem>;
/**
 * @paramLabel _
 * @paramLabel sizeOut
 */
export function CMAudioFormatDescriptionGetMagicCookie(param1: CoreMedia.CMFormatDescription, sizeOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 */
export function CMAudioFormatDescriptionGetMostCompatibleFormat(param1: CoreMedia.CMFormatDescription): Swift.UnsafePointer<CoreAudioTypes.AudioFormatListItem>;
/**
 * @paramLabel _
 */
export function CMAudioFormatDescriptionGetRichestDecodableFormat(param1: CoreMedia.CMFormatDescription): Swift.UnsafePointer<CoreAudioTypes.AudioFormatListItem>;
/**
 * @paramLabel _
 */
export function CMAudioFormatDescriptionGetStreamBasicDescription(param1: CoreMedia.CMFormatDescription): Swift.UnsafePointer<CoreAudioTypes.AudioStreamBasicDescription>;
/**
 * @paramLabel allocator
 * @paramLabel dataBuffer
 * @paramLabel formatDescription
 * @paramLabel sampleCount
 * @paramLabel presentationTimeStamp
 * @paramLabel packetDescriptions
 * @paramLabel sampleBufferOut
 */
export function CMAudioSampleBufferCreateReadyWithPacketDescriptions(allocator: CoreFoundation.CFAllocator, dataBuffer: CoreMedia.CMBlockBuffer, formatDescription: CoreMedia.CMFormatDescription, sampleCount: Swift.Int, presentationTimeStamp: CoreMedia.CMTime, packetDescriptions: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel dataBuffer
 * @paramLabel dataReady
 * @paramLabel makeDataReadyCallback
 * @paramLabel refcon
 * @paramLabel formatDescription
 * @paramLabel sampleCount
 * @paramLabel presentationTimeStamp
 * @paramLabel packetDescriptions
 * @paramLabel sampleBufferOut
 */
export function CMAudioSampleBufferCreateWithPacketDescriptions(allocator: CoreFoundation.CFAllocator, dataBuffer: CoreMedia.CMBlockBuffer, dataReady: Swift.Bool, makeDataReadyCallback: (param0: [CoreMedia.CMSampleBuffer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer, formatDescription: CoreMedia.CMFormatDescription, sampleCount: Swift.Int, presentationTimeStamp: CoreMedia.CMTime, packetDescriptions: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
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
export function CMAudioSampleBufferCreateWithPacketDescriptionsAndMakeDataReadyHandler(param1: CoreFoundation.CFAllocator, param2: CoreMedia.CMBlockBuffer, param3: Swift.Bool, param4: CoreMedia.CMFormatDescription, param5: Swift.Int, param6: CoreMedia.CMTime, param7: Swift.UnsafePointer<CoreAudioTypes.AudioStreamPacketDescription>, param8: Swift.UnsafeMutablePointer, param9: (param0: (CoreMedia.CMSampleBuffer))=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel atOffset
 * @paramLabel length
 * @paramLabel temporaryBlock
 * @paramLabel returnedPointerOut
 */
export function CMBlockBufferAccessDataBytes(param1: CoreMedia.CMBlockBuffer, atOffset: Swift.Int, length: Swift.Int, temporaryBlock: Swift.UnsafeMutableRawPointer, returnedPointerOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel targetBBuf
 * @paramLabel offsetToData
 * @paramLabel dataLength
 * @paramLabel flags
 */
export function CMBlockBufferAppendBufferReference(param1: CoreMedia.CMBlockBuffer, targetBBuf: CoreMedia.CMBlockBuffer, offsetToData: Swift.Int, dataLength: Swift.Int, flags: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel memoryBlock
 * @paramLabel length
 * @paramLabel blockAllocator
 * @paramLabel customBlockSource
 * @paramLabel offsetToData
 * @paramLabel dataLength
 * @paramLabel flags
 */
export function CMBlockBufferAppendMemoryBlock(param1: CoreMedia.CMBlockBuffer, memoryBlock: Swift.UnsafeMutableRawPointer, length: Swift.Int, blockAllocator: CoreFoundation.CFAllocator, customBlockSource: Swift.UnsafePointer<CoreMedia.CMBlockBufferCustomBlockSource>, offsetToData: Swift.Int, dataLength: Swift.Int, flags: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBlockBufferAssureBlockMemory(param1: CoreMedia.CMBlockBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel atOffset
 * @paramLabel dataLength
 * @paramLabel destination
 */
export function CMBlockBufferCopyDataBytes(param1: CoreMedia.CMBlockBuffer, atOffset: Swift.Int, dataLength: Swift.Int, destination: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sourceBuffer
 * @paramLabel blockAllocator
 * @paramLabel customBlockSource
 * @paramLabel offsetToData
 * @paramLabel dataLength
 * @paramLabel flags
 * @paramLabel blockBufferOut
 */
export function CMBlockBufferCreateContiguous(allocator: CoreFoundation.CFAllocator, sourceBuffer: CoreMedia.CMBlockBuffer, blockAllocator: CoreFoundation.CFAllocator, customBlockSource: Swift.UnsafePointer<CoreMedia.CMBlockBufferCustomBlockSource>, offsetToData: Swift.Int, dataLength: Swift.Int, flags: Swift.UInt32, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel capacity
 * @paramLabel flags
 * @paramLabel blockBufferOut
 */
export function CMBlockBufferCreateEmpty(allocator: CoreFoundation.CFAllocator, capacity: Swift.UInt32, flags: Swift.UInt32, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel referenceBuffer
 * @paramLabel offsetToData
 * @paramLabel dataLength
 * @paramLabel flags
 * @paramLabel blockBufferOut
 */
export function CMBlockBufferCreateWithBufferReference(allocator: CoreFoundation.CFAllocator, referenceBuffer: CoreMedia.CMBlockBuffer, offsetToData: Swift.Int, dataLength: Swift.Int, flags: Swift.UInt32, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel memoryBlock
 * @paramLabel blockLength
 * @paramLabel blockAllocator
 * @paramLabel customBlockSource
 * @paramLabel offsetToData
 * @paramLabel dataLength
 * @paramLabel flags
 * @paramLabel blockBufferOut
 */
export function CMBlockBufferCreateWithMemoryBlock(allocator: CoreFoundation.CFAllocator, memoryBlock: Swift.UnsafeMutableRawPointer, blockLength: Swift.Int, blockAllocator: CoreFoundation.CFAllocator, customBlockSource: Swift.UnsafePointer<CoreMedia.CMBlockBufferCustomBlockSource>, offsetToData: Swift.Int, dataLength: Swift.Int, flags: Swift.UInt32, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel with
 * @paramLabel blockBuffer
 * @paramLabel offsetIntoDestination
 * @paramLabel dataLength
 */
export function CMBlockBufferFillDataBytes(_with: Swift.Int8, blockBuffer: CoreMedia.CMBlockBuffer, offsetIntoDestination: Swift.Int, dataLength: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBlockBufferGetDataLength(param1: CoreMedia.CMBlockBuffer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel atOffset
 * @paramLabel lengthAtOffsetOut
 * @paramLabel totalLengthOut
 * @paramLabel dataPointerOut
 */
export function CMBlockBufferGetDataPointer(param1: CoreMedia.CMBlockBuffer, atOffset: Swift.Int, lengthAtOffsetOut: Swift.UnsafeMutablePointer<Swift.Int>, totalLengthOut: Swift.UnsafeMutablePointer<Swift.Int>, dataPointerOut: Swift.UnsafeMutablePointer): Swift.Int32;
export function CMBlockBufferGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CMBlockBufferIsEmpty(param1: CoreMedia.CMBlockBuffer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel atOffset
 * @paramLabel length
 */
export function CMBlockBufferIsRangeContiguous(param1: CoreMedia.CMBlockBuffer, atOffset: Swift.Int, length: Swift.Int): Swift.Bool;
/**
 * @paramLabel with
 * @paramLabel blockBuffer
 * @paramLabel offsetIntoDestination
 * @paramLabel dataLength
 */
export function CMBlockBufferReplaceDataBytes(_with: Swift.UnsafeRawPointer, blockBuffer: CoreMedia.CMBlockBuffer, offsetIntoDestination: Swift.Int, dataLength: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 */
export function CMBufferQueueCallForEachBuffer(param1: CoreMedia.CMBufferQueue, callback: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBufferQueueContainsEndOfData(param1: CoreMedia.CMBufferQueue): Swift.Bool;
/**
 * @paramLabel allocator
 * @paramLabel capacity
 * @paramLabel callbacks
 * @paramLabel queueOut
 */
export function CMBufferQueueCreate(allocator: CoreFoundation.CFAllocator, capacity: Swift.Int, callbacks: Swift.UnsafePointer<CoreMedia.CMBufferCallbacks>, queueOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CMBufferQueueCreateWithHandlers(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.OpaquePointer, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBufferQueueDequeue(param1: CoreMedia.CMBufferQueue): AnyObject;
/**
 * @paramLabel _
 */
export function CMBufferQueueDequeueIfDataReady(param1: CoreMedia.CMBufferQueue): AnyObject;
/**
 * @paramLabel _
 * @paramLabel buffer
 */
export function CMBufferQueueEnqueue(param1: CoreMedia.CMBufferQueue, buffer: AnyObject): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetBufferCount(param1: CoreMedia.CMBufferQueue): Swift.Int;
export function CMBufferQueueGetCallbacksForSampleBuffersSortedByOutputPTS(): Swift.UnsafePointer<CoreMedia.CMBufferCallbacks>;
export function CMBufferQueueGetCallbacksForUnsortedSampleBuffers(): Swift.UnsafePointer<CoreMedia.CMBufferCallbacks>;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetDuration(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetEndPresentationTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetFirstDecodeTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetFirstPresentationTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetHead(param1: CoreMedia.CMBufferQueue): AnyObject;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetMaxPresentationTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetMinDecodeTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetMinPresentationTimeStamp(param1: CoreMedia.CMBufferQueue): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMBufferQueueGetTotalSize(param1: CoreMedia.CMBufferQueue): Swift.Int;
export function CMBufferQueueGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 * @paramLabel condition
 * @paramLabel time
 * @paramLabel triggerTokenOut
 */
export function CMBufferQueueInstallTrigger(param1: CoreMedia.CMBufferQueue, callback: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer])=> void, refcon: Swift.UnsafeMutableRawPointer, condition: Swift.Int32, time: CoreMedia.CMTime, triggerTokenOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CMBufferQueueInstallTriggerHandler(param1: CoreMedia.CMBufferQueue, param2: Swift.Int32, param3: CoreMedia.CMTime, param4: Swift.UnsafeMutablePointer, param5: (param0: (Swift.OpaquePointer))=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CMBufferQueueInstallTriggerHandlerWithIntegerThreshold(param1: CoreMedia.CMBufferQueue, param2: Swift.Int32, param3: Swift.Int, param4: Swift.UnsafeMutablePointer, param5: (param0: (Swift.OpaquePointer))=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 * @paramLabel condition
 * @paramLabel threshold
 * @paramLabel triggerTokenOut
 */
export function CMBufferQueueInstallTriggerWithIntegerThreshold(param1: CoreMedia.CMBufferQueue, callback: (param0: [Swift.UnsafeMutableRawPointer, Swift.OpaquePointer])=> void, refcon: Swift.UnsafeMutableRawPointer, condition: Swift.Int32, threshold: Swift.Int, triggerTokenOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBufferQueueIsAtEndOfData(param1: CoreMedia.CMBufferQueue): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMBufferQueueIsEmpty(param1: CoreMedia.CMBufferQueue): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMBufferQueueMarkEndOfData(param1: CoreMedia.CMBufferQueue): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel triggerToken
 */
export function CMBufferQueueRemoveTrigger(param1: CoreMedia.CMBufferQueue, triggerToken: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMBufferQueueReset(param1: CoreMedia.CMBufferQueue): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 */
export function CMBufferQueueResetWithCallback(param1: CoreMedia.CMBufferQueue, callback: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> void, refcon: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 */
export function CMBufferQueueSetValidationCallback(param1: CoreMedia.CMBufferQueue, callback: (param0: [CoreMedia.CMBufferQueue, AnyObject, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMBufferQueueSetValidationHandler(param1: CoreMedia.CMBufferQueue, param2: (param0: [CoreMedia.CMBufferQueue, AnyObject])=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel triggerToken
 */
export function CMBufferQueueTestTrigger(param1: CoreMedia.CMBufferQueue, triggerToken: Swift.OpaquePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMClockConvertHostTimeToSystemUnits(param1: CoreMedia.CMTime): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel clockTimeOut
 * @paramLabel referenceClockTimeOut
 */
export function CMClockGetAnchorTime(param1: CoreMedia.CMClock, clockTimeOut: Swift.UnsafeMutablePointer<CoreMedia.CMTime>, referenceClockTimeOut: Swift.UnsafeMutablePointer<CoreMedia.CMTime>): Swift.Int32;
export function CMClockGetHostTimeClock(): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMClockGetTime(param1: CoreMedia.CMClock): CoreMedia.CMTime;
export function CMClockGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CMClockInvalidate(param1: CoreMedia.CMClock): void;
/**
 * @paramLabel _
 */
export function CMClockMakeHostTimeFromSystemUnits(param1: Swift.UInt64): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel otherClock
 */
export function CMClockMightDrift(param1: CoreMedia.CMClock, otherClock: CoreMedia.CMClock): Swift.Bool;
/**
 * @paramLabel allocator
 * @paramLabel closedCaptionFormatDescription
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMClosedCaptionFormatDescriptionCopyAsBigEndianClosedCaptionDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, closedCaptionFormatDescription: CoreMedia.CMFormatDescription, flavor: CoreMedia.CMClosedCaptionDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianClosedCaptionDescriptionBlockBuffer
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMClosedCaptionFormatDescriptionCreateFromBigEndianClosedCaptionDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianClosedCaptionDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMClosedCaptionDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianClosedCaptionDescriptionData
 * @paramLabel size
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMClosedCaptionFormatDescriptionCreateFromBigEndianClosedCaptionDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianClosedCaptionDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, flavor: CoreMedia.CMClosedCaptionDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel target
 * @paramLabel attachmentMode
 */
export function CMCopyDictionaryOfAttachments(allocator: CoreFoundation.CFAllocator, target: AnyObject, attachmentMode: Swift.UInt32): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel flavor
 */
export function CMDoesBigEndianSoundDescriptionRequireLegacyCBRSampleTableLayout(param1: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMSoundDescriptionFlavor): Swift.Bool;
/**
 * @paramLabel allocator
 * @paramLabel mediaType
 * @paramLabel mediaSubType
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMFormatDescriptionCreate(allocator: CoreFoundation.CFAllocator, mediaType: Swift.UInt32, mediaSubType: Swift.UInt32, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel otherFormatDescription
 */
export function CMFormatDescriptionEqual(param1: CoreMedia.CMFormatDescription, otherFormatDescription: CoreMedia.CMFormatDescription): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel otherFormatDescription
 * @paramLabel extensionKeysToIgnore
 * @paramLabel sampleDescriptionExtensionAtomKeysToIgnore
 */
export function CMFormatDescriptionEqualIgnoringExtensionKeys(param1: CoreMedia.CMFormatDescription, otherFormatDescription: CoreMedia.CMFormatDescription, extensionKeysToIgnore: AnyObject, sampleDescriptionExtensionAtomKeysToIgnore: AnyObject): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel extensionKey
 */
export function CMFormatDescriptionGetExtension(param1: CoreMedia.CMFormatDescription, extensionKey: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 */
export function CMFormatDescriptionGetExtensions(param1: CoreMedia.CMFormatDescription): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CMFormatDescriptionGetMediaSubType(param1: CoreMedia.CMFormatDescription): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CMFormatDescriptionGetMediaType(param1: CoreMedia.CMFormatDescription): Swift.UInt32;
export function CMFormatDescriptionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel key
 * @paramLabel attachmentModeOut
 */
export function CMGetAttachment(param1: AnyObject, key: CoreFoundation.CFString, attachmentModeOut: Swift.UnsafeMutablePointer<Swift.UInt32>): AnyObject;
/**
 * @paramLabel options
 */
export function CMMemoryPoolCreate(options: CoreFoundation.CFDictionary): CoreMedia.CMMemoryPool;
/**
 * @paramLabel _
 */
export function CMMemoryPoolFlush(param1: CoreMedia.CMMemoryPool): void;
/**
 * @paramLabel _
 */
export function CMMemoryPoolGetAllocator(param1: CoreMedia.CMMemoryPool): CoreFoundation.CFAllocator;
export function CMMemoryPoolGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CMMemoryPoolInvalidate(param1: CoreMedia.CMMemoryPool): void;
/**
 * @paramLabel allocator
 * @paramLabel key
 * @paramLabel keySpace
 * @paramLabel identifierOut
 */
export function CMMetadataCreateIdentifierForKeyAndKeySpace(allocator: CoreFoundation.CFAllocator, key: AnyObject, keySpace: CoreFoundation.CFString, identifierOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel identifier
 * @paramLabel keyOut
 */
export function CMMetadataCreateKeyFromIdentifier(allocator: CoreFoundation.CFAllocator, identifier: CoreFoundation.CFString, keyOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel identifier
 * @paramLabel keyOut
 */
export function CMMetadataCreateKeyFromIdentifierAsCFData(allocator: CoreFoundation.CFAllocator, identifier: CoreFoundation.CFString, keyOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel identifier
 * @paramLabel keySpaceOut
 */
export function CMMetadataCreateKeySpaceFromIdentifier(allocator: CoreFoundation.CFAllocator, identifier: CoreFoundation.CFString, keySpaceOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel conformsTo
 */
export function CMMetadataDataTypeRegistryDataTypeConformsToDataType(param1: CoreFoundation.CFString, conformsTo: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMMetadataDataTypeRegistryDataTypeIsBaseDataType(param1: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMMetadataDataTypeRegistryDataTypeIsRegistered(param1: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMMetadataDataTypeRegistryGetBaseDataTypeForConformingDataType(param1: CoreFoundation.CFString): CoreFoundation.CFString;
export function CMMetadataDataTypeRegistryGetBaseDataTypes(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CMMetadataDataTypeRegistryGetConformingDataTypes(param1: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CMMetadataDataTypeRegistryGetDataTypeDescription(param1: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel description
 * @paramLabel conformingDataTypes
 */
export function CMMetadataDataTypeRegistryRegisterDataType(param1: CoreFoundation.CFString, description: CoreFoundation.CFString, conformingDataTypes: CoreFoundation.CFArray): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel metadataFormatDescription
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMMetadataFormatDescriptionCopyAsBigEndianMetadataDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, metadataFormatDescription: CoreMedia.CMFormatDescription, flavor: CoreMedia.CMMetadataDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sourceDescription
 * @paramLabel otherSourceDescription
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateByMergingMetadataFormatDescriptions(allocator: CoreFoundation.CFAllocator, sourceDescription: CoreMedia.CMFormatDescription, otherSourceDescription: CoreMedia.CMFormatDescription, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianMetadataDescriptionBlockBuffer
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateFromBigEndianMetadataDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianMetadataDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMMetadataDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianMetadataDescriptionData
 * @paramLabel size
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateFromBigEndianMetadataDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianMetadataDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, flavor: CoreMedia.CMMetadataDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel metadataType
 * @paramLabel keys
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateWithKeys(allocator: CoreFoundation.CFAllocator, metadataType: Swift.UInt32, keys: CoreFoundation.CFArray, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sourceDescription
 * @paramLabel metadataSpecifications
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateWithMetadataFormatDescriptionAndMetadataSpecifications(allocator: CoreFoundation.CFAllocator, sourceDescription: CoreMedia.CMFormatDescription, metadataSpecifications: CoreFoundation.CFArray, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel metadataType
 * @paramLabel metadataSpecifications
 * @paramLabel formatDescriptionOut
 */
export function CMMetadataFormatDescriptionCreateWithMetadataSpecifications(allocator: CoreFoundation.CFAllocator, metadataType: Swift.UInt32, metadataSpecifications: CoreFoundation.CFArray, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMMetadataFormatDescriptionGetIdentifiers(param1: CoreMedia.CMFormatDescription): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel localKeyID
 */
export function CMMetadataFormatDescriptionGetKeyWithLocalID(param1: CoreMedia.CMFormatDescription, localKeyID: Swift.UInt32): CoreFoundation.CFDictionary;
/**
 * @paramLabel allocator
 * @paramLabel muxType
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMMuxedFormatDescriptionCreate(allocator: CoreFoundation.CFAllocator, muxType: Swift.UInt32, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel destination
 */
export function CMPropagateAttachments(param1: AnyObject, destination: AnyObject): void;
/**
 * @paramLabel _
 */
export function CMRemoveAllAttachments(param1: AnyObject): void;
/**
 * @paramLabel _
 * @paramLabel key
 */
export function CMRemoveAttachment(param1: AnyObject, key: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSampleBufferCallBlockForEachSample(param1: CoreMedia.CMSampleBuffer, param2: (param0: [CoreMedia.CMSampleBuffer, Swift.Int])=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 */
export function CMSampleBufferCallForEachSample(param1: CoreMedia.CMSampleBuffer, callback: (param0: [CoreMedia.CMSampleBuffer, Swift.Int, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel at
 * @paramLabel frameCount
 * @paramLabel into
 */
export function CMSampleBufferCopyPCMDataIntoAudioBufferList(param1: CoreMedia.CMSampleBuffer, at: Swift.Int32, frameCount: Swift.Int32, into: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sampleBuffer
 * @paramLabel sampleRange
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCopySampleBufferForRange(allocator: CoreFoundation.CFAllocator, sampleBuffer: CoreMedia.CMSampleBuffer, sampleRange: CoreFoundation.CFRange, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel dataBuffer
 * @paramLabel dataReady
 * @paramLabel makeDataReadyCallback
 * @paramLabel refcon
 * @paramLabel formatDescription
 * @paramLabel sampleCount
 * @paramLabel sampleTimingEntryCount
 * @paramLabel sampleTimingArray
 * @paramLabel sampleSizeEntryCount
 * @paramLabel sampleSizeArray
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreate(allocator: CoreFoundation.CFAllocator, dataBuffer: CoreMedia.CMBlockBuffer, dataReady: Swift.Bool, makeDataReadyCallback: (param0: [CoreMedia.CMSampleBuffer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer, formatDescription: CoreMedia.CMFormatDescription, sampleCount: Swift.Int, sampleTimingEntryCount: Swift.Int, sampleTimingArray: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, sampleSizeEntryCount: Swift.Int, sampleSizeArray: Swift.UnsafePointer<Swift.Int>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sampleBuffer
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreateCopy(allocator: CoreFoundation.CFAllocator, sampleBuffer: CoreMedia.CMSampleBuffer, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sampleBuffer
 * @paramLabel sampleTimingEntryCount
 * @paramLabel sampleTimingArray
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreateCopyWithNewTiming(allocator: CoreFoundation.CFAllocator, sampleBuffer: CoreMedia.CMSampleBuffer, sampleTimingEntryCount: Swift.Int, sampleTimingArray: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel imageBuffer
 * @paramLabel dataReady
 * @paramLabel makeDataReadyCallback
 * @paramLabel refcon
 * @paramLabel formatDescription
 * @paramLabel sampleTiming
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreateForImageBuffer(allocator: CoreFoundation.CFAllocator, imageBuffer: CoreVideo.CVBuffer, dataReady: Swift.Bool, makeDataReadyCallback: (param0: [CoreMedia.CMSampleBuffer, Swift.UnsafeMutableRawPointer])=> Swift.Int32, refcon: Swift.UnsafeMutableRawPointer, formatDescription: CoreMedia.CMFormatDescription, sampleTiming: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CMSampleBufferCreateForImageBufferWithMakeDataReadyHandler(param1: CoreFoundation.CFAllocator, param2: CoreVideo.CVBuffer, param3: Swift.Bool, param4: CoreMedia.CMFormatDescription, param5: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, param6: Swift.UnsafeMutablePointer, param7: (param0: (CoreMedia.CMSampleBuffer))=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel dataBuffer
 * @paramLabel formatDescription
 * @paramLabel sampleCount
 * @paramLabel sampleTimingEntryCount
 * @paramLabel sampleTimingArray
 * @paramLabel sampleSizeEntryCount
 * @paramLabel sampleSizeArray
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreateReady(allocator: CoreFoundation.CFAllocator, dataBuffer: CoreMedia.CMBlockBuffer, formatDescription: CoreMedia.CMFormatDescription, sampleCount: Swift.Int, sampleTimingEntryCount: Swift.Int, sampleTimingArray: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, sampleSizeEntryCount: Swift.Int, sampleSizeArray: Swift.UnsafePointer<Swift.Int>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel imageBuffer
 * @paramLabel formatDescription
 * @paramLabel sampleTiming
 * @paramLabel sampleBufferOut
 */
export function CMSampleBufferCreateReadyWithImageBuffer(allocator: CoreFoundation.CFAllocator, imageBuffer: CoreVideo.CVBuffer, formatDescription: CoreMedia.CMFormatDescription, sampleTiming: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, sampleBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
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
 * @paramLabel _
 */
export function CMSampleBufferCreateWithMakeDataReadyHandler(param1: CoreFoundation.CFAllocator, param2: CoreMedia.CMBlockBuffer, param3: Swift.Bool, param4: CoreMedia.CMFormatDescription, param5: Swift.Int, param6: Swift.Int, param7: Swift.UnsafePointer<CoreMedia.CMSampleTimingInfo>, param8: Swift.Int, param9: Swift.UnsafePointer<Swift.Int>, param10: Swift.UnsafeMutablePointer, param11: (param0: (CoreMedia.CMSampleBuffer))=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferDataIsReady(param1: CoreMedia.CMSampleBuffer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel bufferListSizeNeededOut
 * @paramLabel bufferListOut
 * @paramLabel bufferListSize
 * @paramLabel blockBufferAllocator
 * @paramLabel blockBufferMemoryAllocator
 * @paramLabel flags
 * @paramLabel blockBufferOut
 */
export function CMSampleBufferGetAudioBufferListWithRetainedBlockBuffer(param1: CoreMedia.CMSampleBuffer, bufferListSizeNeededOut: Swift.UnsafeMutablePointer<Swift.Int>, bufferListOut: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, bufferListSize: Swift.Int, blockBufferAllocator: CoreFoundation.CFAllocator, blockBufferMemoryAllocator: CoreFoundation.CFAllocator, flags: Swift.UInt32, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel allocatedSize
 * @paramLabel packetDescriptionsOut
 * @paramLabel packetDescriptionsSizeNeededOut
 */
export function CMSampleBufferGetAudioStreamPacketDescriptions(param1: CoreMedia.CMSampleBuffer, allocatedSize: Swift.Int, packetDescriptionsOut: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, packetDescriptionsSizeNeededOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel packetDescriptionsPointerOut
 * @paramLabel sizeOut
 */
export function CMSampleBufferGetAudioStreamPacketDescriptionsPtr(param1: CoreMedia.CMSampleBuffer, packetDescriptionsPointerOut: Swift.UnsafeMutablePointer, sizeOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetDataBuffer(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMBlockBuffer;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetDecodeTimeStamp(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetDuration(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetFormatDescription(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMFormatDescription;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetImageBuffer(param1: CoreMedia.CMSampleBuffer): CoreVideo.CVBuffer;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetNumSamples(param1: CoreMedia.CMSampleBuffer): Swift.Int;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetOutputDecodeTimeStamp(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetOutputDuration(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetOutputPresentationTimeStamp(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel entryCount
 * @paramLabel arrayToFill
 * @paramLabel entriesNeededOut
 */
export function CMSampleBufferGetOutputSampleTimingInfoArray(param1: CoreMedia.CMSampleBuffer, entryCount: Swift.Int, arrayToFill: Swift.UnsafeMutablePointer<CoreMedia.CMSampleTimingInfo>, entriesNeededOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetPresentationTimeStamp(param1: CoreMedia.CMSampleBuffer): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel createIfNecessary
 */
export function CMSampleBufferGetSampleAttachmentsArray(param1: CoreMedia.CMSampleBuffer, createIfNecessary: Swift.Bool): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel at
 */
export function CMSampleBufferGetSampleSize(param1: CoreMedia.CMSampleBuffer, at: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel entryCount
 * @paramLabel arrayToFill
 * @paramLabel entriesNeededOut
 */
export function CMSampleBufferGetSampleSizeArray(param1: CoreMedia.CMSampleBuffer, entryCount: Swift.Int, arrayToFill: Swift.UnsafeMutablePointer<Swift.Int>, entriesNeededOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel at
 * @paramLabel timingInfoOut
 */
export function CMSampleBufferGetSampleTimingInfo(param1: CoreMedia.CMSampleBuffer, at: Swift.Int, timingInfoOut: Swift.UnsafeMutablePointer<CoreMedia.CMSampleTimingInfo>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel entryCount
 * @paramLabel arrayToFill
 * @paramLabel entriesNeededOut
 */
export function CMSampleBufferGetSampleTimingInfoArray(param1: CoreMedia.CMSampleBuffer, entryCount: Swift.Int, arrayToFill: Swift.UnsafeMutablePointer<CoreMedia.CMSampleTimingInfo>, entriesNeededOut: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferGetTotalSampleSize(param1: CoreMedia.CMSampleBuffer): Swift.Int;
export function CMSampleBufferGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel statusOut
 */
export function CMSampleBufferHasDataFailed(param1: CoreMedia.CMSampleBuffer, statusOut: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMSampleBufferInvalidate(param1: CoreMedia.CMSampleBuffer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferIsValid(param1: CoreMedia.CMSampleBuffer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMSampleBufferMakeDataReady(param1: CoreMedia.CMSampleBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel newValue
 */
export function CMSampleBufferSetDataBuffer(param1: CoreMedia.CMSampleBuffer, newValue: CoreMedia.CMBlockBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel blockBufferAllocator
 * @paramLabel blockBufferMemoryAllocator
 * @paramLabel flags
 * @paramLabel bufferList
 */
export function CMSampleBufferSetDataBufferFromAudioBufferList(param1: CoreMedia.CMSampleBuffer, blockBufferAllocator: CoreFoundation.CFAllocator, blockBufferMemoryAllocator: CoreFoundation.CFAllocator, flags: Swift.UInt32, bufferList: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel status
 */
export function CMSampleBufferSetDataFailed(param1: CoreMedia.CMSampleBuffer, status: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSampleBufferSetDataReady(param1: CoreMedia.CMSampleBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel callback
 * @paramLabel refcon
 */
export function CMSampleBufferSetInvalidateCallback(param1: CoreMedia.CMSampleBuffer, callback: (param0: [CoreMedia.CMSampleBuffer, Swift.UInt64])=> void, refcon: Swift.UInt64): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel invalidateHandler
 */
export function CMSampleBufferSetInvalidateHandler(param1: CoreMedia.CMSampleBuffer, invalidateHandler: (param0: (CoreMedia.CMSampleBuffer))=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel newValue
 */
export function CMSampleBufferSetOutputPresentationTimeStamp(param1: CoreMedia.CMSampleBuffer, newValue: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel sampleBufferToTrack
 */
export function CMSampleBufferTrackDataReadiness(param1: CoreMedia.CMSampleBuffer, sampleBufferToTrack: CoreMedia.CMSampleBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel key
 * @paramLabel value
 * @paramLabel attachmentMode
 */
export function CMSetAttachment(param1: AnyObject, key: CoreFoundation.CFString, value: AnyObject, attachmentMode: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel attachments
 * @paramLabel attachmentMode
 */
export function CMSetAttachments(param1: AnyObject, attachments: CoreFoundation.CFDictionary, attachmentMode: Swift.UInt32): void;
/**
 * @paramLabel allocator
 * @paramLabel capacity
 * @paramLabel queueOut
 */
export function CMSimpleQueueCreate(allocator: CoreFoundation.CFAllocator, capacity: Swift.Int32, queueOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSimpleQueueDequeue(param1: CoreMedia.CMSimpleQueue): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel element
 */
export function CMSimpleQueueEnqueue(param1: CoreMedia.CMSimpleQueue, element: Swift.UnsafeRawPointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSimpleQueueGetCapacity(param1: CoreMedia.CMSimpleQueue): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSimpleQueueGetCount(param1: CoreMedia.CMSimpleQueue): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSimpleQueueGetHead(param1: CoreMedia.CMSimpleQueue): Swift.UnsafeRawPointer;
export function CMSimpleQueueGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CMSimpleQueueReset(param1: CoreMedia.CMSimpleQueue): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianClosedCaptionDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianImageDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianMetadataDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianSoundDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianTextDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapBigEndianTimeCodeDescriptionToHost(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianClosedCaptionDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianImageDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianMetadataDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianSoundDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianTextDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSwapHostEndianTimeCodeDescriptionToBig(param1: Swift.UnsafeMutablePointer<Swift.UInt8>, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel from
 * @paramLabel to
 */
export function CMSyncConvertTime(param1: CoreMedia.CMTime, from: AnyObject, to: AnyObject): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel relativeTo
 */
export function CMSyncGetRelativeRate(param1: AnyObject, relativeTo: AnyObject): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel relativeTo
 * @paramLabel relativeRateOut
 * @paramLabel anchorTimeOut
 * @paramLabel relativeToAnchorTimeOut
 */
export function CMSyncGetRelativeRateAndAnchorTime(param1: AnyObject, relativeTo: AnyObject, relativeRateOut: Swift.UnsafeMutablePointer<Swift.Double>, anchorTimeOut: Swift.UnsafeMutablePointer<CoreMedia.CMTime>, relativeToAnchorTimeOut: Swift.UnsafeMutablePointer<CoreMedia.CMTime>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMSyncGetTime(param1: AnyObject): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMSyncMightDrift(param1: AnyObject, param2: AnyObject): Swift.Bool;
/**
 * @paramLabel allocator
 * @paramLabel textFormatDescription
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMTextFormatDescriptionCopyAsBigEndianTextDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, textFormatDescription: CoreMedia.CMFormatDescription, flavor: CoreMedia.CMTextDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianTextDescriptionBlockBuffer
 * @paramLabel flavor
 * @paramLabel mediaType
 * @paramLabel formatDescriptionOut
 */
export function CMTextFormatDescriptionCreateFromBigEndianTextDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianTextDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMTextDescriptionFlavor, mediaType: Swift.UInt32, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianTextDescriptionData
 * @paramLabel size
 * @paramLabel flavor
 * @paramLabel mediaType
 * @paramLabel formatDescriptionOut
 */
export function CMTextFormatDescriptionCreateFromBigEndianTextDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianTextDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, flavor: CoreMedia.CMTextDescriptionFlavor, mediaType: Swift.UInt32, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel localFontIDOut
 * @paramLabel boldOut
 * @paramLabel italicOut
 * @paramLabel underlineOut
 * @paramLabel fontSizeOut
 * @paramLabel colorComponentsOut
 */
export function CMTextFormatDescriptionGetDefaultStyle(param1: CoreMedia.CMFormatDescription, localFontIDOut: Swift.UnsafeMutablePointer<Swift.UInt16>, boldOut: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, italicOut: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, underlineOut: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, fontSizeOut: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, colorComponentsOut: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel originIsAtTopLeft
 * @paramLabel heightOfTextTrack
 * @paramLabel defaultTextBoxOut
 */
export function CMTextFormatDescriptionGetDefaultTextBox(param1: CoreMedia.CMFormatDescription, originIsAtTopLeft: Swift.Bool, heightOfTextTrack: CoreGraphics.CGFloat, defaultTextBoxOut: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel displayFlagsOut
 */
export function CMTextFormatDescriptionGetDisplayFlags(param1: CoreMedia.CMFormatDescription, displayFlagsOut: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel localFontID
 * @paramLabel fontNameOut
 */
export function CMTextFormatDescriptionGetFontName(param1: CoreMedia.CMFormatDescription, localFontID: Swift.UInt16, fontNameOut: Swift.AutoreleasingUnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel horizontalOut
 * @paramLabel verticalOut
 */
export function CMTextFormatDescriptionGetJustification(param1: CoreMedia.CMFormatDescription, horizontalOut: Swift.UnsafeMutablePointer<Swift.Int8>, verticalOut: Swift.UnsafeMutablePointer<Swift.Int8>): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMTimeAbsoluteValue(param1: CoreMedia.CMTime): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeAdd(param1: CoreMedia.CMTime, param2: CoreMedia.CMTime): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel range
 */
export function CMTimeClampToRange(param1: CoreMedia.CMTime, range: CoreMedia.CMTimeRange): CoreMedia.CMTime;
/**
 * @paramLabel allocator
 * @paramLabel timeCodeFormatDescription
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMTimeCodeFormatDescriptionCopyAsBigEndianTimeCodeDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, timeCodeFormatDescription: CoreMedia.CMFormatDescription, flavor: CoreMedia.CMTimeCodeDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel timeCodeFormatType
 * @paramLabel frameDuration
 * @paramLabel frameQuanta
 * @paramLabel flags
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMTimeCodeFormatDescriptionCreate(allocator: CoreFoundation.CFAllocator, timeCodeFormatType: Swift.UInt32, frameDuration: CoreMedia.CMTime, frameQuanta: Swift.UInt32, flags: Swift.UInt32, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianTimeCodeDescriptionBlockBuffer
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMTimeCodeFormatDescriptionCreateFromBigEndianTimeCodeDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianTimeCodeDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, flavor: CoreMedia.CMTimeCodeDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianTimeCodeDescriptionData
 * @paramLabel size
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMTimeCodeFormatDescriptionCreateFromBigEndianTimeCodeDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianTimeCodeDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, flavor: CoreMedia.CMTimeCodeDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMTimeCodeFormatDescriptionGetFrameDuration(param1: CoreMedia.CMFormatDescription): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMTimeCodeFormatDescriptionGetFrameQuanta(param1: CoreMedia.CMFormatDescription): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CMTimeCodeFormatDescriptionGetTimeCodeFlags(param1: CoreMedia.CMFormatDescription): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeCompare(param1: CoreMedia.CMTime, param2: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timescale
 * @paramLabel method
 */
export function CMTimeConvertScale(param1: CoreMedia.CMTime, timescale: Swift.Int32, method: CoreMedia.CMTimeRoundingMethod): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel allocator
 */
export function CMTimeCopyAsDictionary(param1: CoreMedia.CMTime, allocator: CoreFoundation.CFAllocator): CoreFoundation.CFDictionary;
/**
 * @paramLabel allocator
 * @paramLabel time
 */
export function CMTimeCopyDescription(allocator: CoreFoundation.CFAllocator, time: CoreMedia.CMTime): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel foldRange
 */
export function CMTimeFoldIntoRange(param1: CoreMedia.CMTime, foldRange: CoreMedia.CMTimeRange): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMTimeGetSeconds(param1: CoreMedia.CMTime): Swift.Double;
/**
 * @paramLabel value
 * @paramLabel timescale
 */
export function CMTimeMake(value: Swift.Int64, timescale: Swift.Int32): CoreMedia.CMTime;
/**
 * @paramLabel _
 */
export function CMTimeMakeFromDictionary(param1: CoreFoundation.CFDictionary): CoreMedia.CMTime;
/**
 * @paramLabel value
 * @paramLabel timescale
 * @paramLabel epoch
 */
export function CMTimeMakeWithEpoch(value: Swift.Int64, timescale: Swift.Int32, epoch: Swift.Int64): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel preferredTimescale
 */
export function CMTimeMakeWithSeconds(param1: Swift.Double, preferredTimescale: Swift.Int32): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel fromRange
 * @paramLabel toRange
 */
export function CMTimeMapDurationFromRangeToRange(param1: CoreMedia.CMTime, fromRange: CoreMedia.CMTimeRange, toRange: CoreMedia.CMTimeRange): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel fromRange
 * @paramLabel toRange
 */
export function CMTimeMapTimeFromRangeToRange(param1: CoreMedia.CMTime, fromRange: CoreMedia.CMTimeRange, toRange: CoreMedia.CMTimeRange): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel allocator
 */
export function CMTimeMappingCopyAsDictionary(param1: CoreMedia.CMTimeMapping, allocator: CoreFoundation.CFAllocator): CoreFoundation.CFDictionary;
/**
 * @paramLabel allocator
 * @paramLabel mapping
 */
export function CMTimeMappingCopyDescription(allocator: CoreFoundation.CFAllocator, mapping: CoreMedia.CMTimeMapping): CoreFoundation.CFString;
/**
 * @paramLabel source
 * @paramLabel target
 */
export function CMTimeMappingMake(source: CoreMedia.CMTimeRange, target: CoreMedia.CMTimeRange): CoreMedia.CMTimeMapping;
/**
 * @paramLabel target
 */
export function CMTimeMappingMakeEmpty(target: CoreMedia.CMTimeRange): CoreMedia.CMTimeMapping;
/**
 * @paramLabel _
 */
export function CMTimeMappingMakeFromDictionary(param1: CoreFoundation.CFDictionary): CoreMedia.CMTimeMapping;
/**
 * @paramLabel _
 */
export function CMTimeMappingShow(param1: CoreMedia.CMTimeMapping): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeMaximum(param1: CoreMedia.CMTime, param2: CoreMedia.CMTime): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeMinimum(param1: CoreMedia.CMTime, param2: CoreMedia.CMTime): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel multiplier
 */
export function CMTimeMultiply(param1: CoreMedia.CMTime, multiplier: Swift.Int32): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel multiplier
 */
export function CMTimeMultiplyByFloat64(param1: CoreMedia.CMTime, multiplier: Swift.Double): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel multiplier
 * @paramLabel divisor
 */
export function CMTimeMultiplyByRatio(param1: CoreMedia.CMTime, multiplier: Swift.Int32, divisor: Swift.Int32): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel time
 */
export function CMTimeRangeContainsTime(param1: CoreMedia.CMTimeRange, time: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel otherRange
 */
export function CMTimeRangeContainsTimeRange(param1: CoreMedia.CMTimeRange, otherRange: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel allocator
 */
export function CMTimeRangeCopyAsDictionary(param1: CoreMedia.CMTimeRange, allocator: CoreFoundation.CFAllocator): CoreFoundation.CFDictionary;
/**
 * @paramLabel allocator
 * @paramLabel range
 */
export function CMTimeRangeCopyDescription(allocator: CoreFoundation.CFAllocator, range: CoreMedia.CMTimeRange): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeRangeEqual(param1: CoreMedia.CMTimeRange, param2: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel start
 * @paramLabel end
 */
export function CMTimeRangeFromTimeToTime(start: CoreMedia.CMTime, end: CoreMedia.CMTime): CoreMedia.CMTimeRange;
/**
 * @paramLabel _
 */
export function CMTimeRangeGetEnd(param1: CoreMedia.CMTimeRange): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel otherRange
 */
export function CMTimeRangeGetIntersection(param1: CoreMedia.CMTimeRange, otherRange: CoreMedia.CMTimeRange): CoreMedia.CMTimeRange;
/**
 * @paramLabel _
 * @paramLabel otherRange
 */
export function CMTimeRangeGetUnion(param1: CoreMedia.CMTimeRange, otherRange: CoreMedia.CMTimeRange): CoreMedia.CMTimeRange;
/**
 * @paramLabel start
 * @paramLabel duration
 */
export function CMTimeRangeMake(start: CoreMedia.CMTime, duration: CoreMedia.CMTime): CoreMedia.CMTimeRange;
/**
 * @paramLabel _
 */
export function CMTimeRangeMakeFromDictionary(param1: CoreFoundation.CFDictionary): CoreMedia.CMTimeRange;
/**
 * @paramLabel _
 */
export function CMTimeRangeShow(param1: CoreMedia.CMTimeRange): void;
/**
 * @paramLabel _
 */
export function CMTimeShow(param1: CoreMedia.CMTime): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimeSubtract(param1: CoreMedia.CMTime, param2: CoreMedia.CMTime): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel timer
 * @paramLabel runloop
 */
export function CMTimebaseAddTimer(param1: CoreMedia.CMTimebase, timer: CoreFoundation.CFRunLoopTimer, runloop: CoreFoundation.CFRunLoop): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timerSource
 */
export function CMTimebaseAddTimerDispatchSource(param1: CoreMedia.CMTimebase, timerSource: Dispatch.DispatchSource): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMTimebaseCopyMaster(param1: CoreMedia.CMTimebase): AnyObject;
/**
 * @paramLabel _
 */
export function CMTimebaseCopyMasterClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMTimebaseCopyMasterTimebase(param1: CoreMedia.CMTimebase): CoreMedia.CMTimebase;
/**
 * @paramLabel _
 */
export function CMTimebaseCopySource(param1: CoreMedia.CMTimebase): AnyObject;
/**
 * @paramLabel _
 */
export function CMTimebaseCopySourceClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMTimebaseCopySourceTimebase(param1: CoreMedia.CMTimebase): CoreMedia.CMTimebase;
/**
 * @paramLabel _
 */
export function CMTimebaseCopyUltimateMasterClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMTimebaseCopyUltimateSourceClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel allocator
 * @paramLabel masterClock
 * @paramLabel timebaseOut
 */
export function CMTimebaseCreateWithMasterClock(allocator: CoreFoundation.CFAllocator, masterClock: CoreMedia.CMClock, timebaseOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel masterTimebase
 * @paramLabel timebaseOut
 */
export function CMTimebaseCreateWithMasterTimebase(allocator: CoreFoundation.CFAllocator, masterTimebase: CoreMedia.CMTimebase, timebaseOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sourceClock
 * @paramLabel timebaseOut
 */
export function CMTimebaseCreateWithSourceClock(allocator: CoreFoundation.CFAllocator, sourceClock: CoreMedia.CMClock, timebaseOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel sourceTimebase
 * @paramLabel timebaseOut
 */
export function CMTimebaseCreateWithSourceTimebase(allocator: CoreFoundation.CFAllocator, sourceTimebase: CoreMedia.CMTimebase, timebaseOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CMTimebaseGetEffectiveRate(param1: CoreMedia.CMTimebase): Swift.Double;
/**
 * @paramLabel _
 */
export function CMTimebaseGetMaster(param1: CoreMedia.CMTimebase): AnyObject;
/**
 * @paramLabel _
 */
export function CMTimebaseGetMasterClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMTimebaseGetMasterTimebase(param1: CoreMedia.CMTimebase): CoreMedia.CMTimebase;
/**
 * @paramLabel _
 */
export function CMTimebaseGetRate(param1: CoreMedia.CMTimebase): Swift.Double;
/**
 * @paramLabel _
 */
export function CMTimebaseGetTime(param1: CoreMedia.CMTimebase): CoreMedia.CMTime;
/**
 * @paramLabel _
 * @paramLabel timeOut
 * @paramLabel rateOut
 */
export function CMTimebaseGetTimeAndRate(param1: CoreMedia.CMTimebase, timeOut: Swift.UnsafeMutablePointer<CoreMedia.CMTime>, rateOut: Swift.UnsafeMutablePointer<Swift.Double>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timescale
 * @paramLabel method
 */
export function CMTimebaseGetTimeWithTimeScale(param1: CoreMedia.CMTimebase, timescale: Swift.Int32, method: CoreMedia.CMTimeRoundingMethod): CoreMedia.CMTime;
export function CMTimebaseGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CMTimebaseGetUltimateMasterClock(param1: CoreMedia.CMTimebase): CoreMedia.CMClock;
/**
 * @paramLabel _
 */
export function CMTimebaseNotificationBarrier(param1: CoreMedia.CMTimebase): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timer
 */
export function CMTimebaseRemoveTimer(param1: CoreMedia.CMTimebase, timer: CoreFoundation.CFRunLoopTimer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timerSource
 */
export function CMTimebaseRemoveTimerDispatchSource(param1: CoreMedia.CMTimebase, timerSource: Dispatch.DispatchSource): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timebaseTime
 * @paramLabel immediateSourceTime
 */
export function CMTimebaseSetAnchorTime(param1: CoreMedia.CMTimebase, timebaseTime: CoreMedia.CMTime, immediateSourceTime: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimebaseSetMasterClock(param1: CoreMedia.CMTimebase, param2: CoreMedia.CMClock): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimebaseSetMasterTimebase(param1: CoreMedia.CMTimebase, param2: CoreMedia.CMTimebase): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel rate
 */
export function CMTimebaseSetRate(param1: CoreMedia.CMTimebase, rate: Swift.Double): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel rate
 * @paramLabel anchorTime
 * @paramLabel immediateSourceTime
 */
export function CMTimebaseSetRateAndAnchorTime(param1: CoreMedia.CMTimebase, rate: Swift.Double, anchorTime: CoreMedia.CMTime, immediateSourceTime: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimebaseSetSourceClock(param1: CoreMedia.CMTimebase, param2: CoreMedia.CMClock): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CMTimebaseSetSourceTimebase(param1: CoreMedia.CMTimebase, param2: CoreMedia.CMTimebase): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel time
 */
export function CMTimebaseSetTime(param1: CoreMedia.CMTimebase, time: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timerSource
 * @paramLabel fireTime
 * @paramLabel flags
 */
export function CMTimebaseSetTimerDispatchSourceNextFireTime(param1: CoreMedia.CMTimebase, timerSource: Dispatch.DispatchSource, fireTime: CoreMedia.CMTime, flags: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timerSource
 */
export function CMTimebaseSetTimerDispatchSourceToFireImmediately(param1: CoreMedia.CMTimebase, timerSource: Dispatch.DispatchSource): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timer
 * @paramLabel fireTime
 * @paramLabel flags
 */
export function CMTimebaseSetTimerNextFireTime(param1: CoreMedia.CMTimebase, timer: CoreFoundation.CFRunLoopTimer, fireTime: CoreMedia.CMTime, flags: Swift.UInt32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel timer
 */
export function CMTimebaseSetTimerToFireImmediately(param1: CoreMedia.CMTimebase, timer: CoreFoundation.CFRunLoopTimer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel videoFormatDescription
 * @paramLabel stringEncoding
 * @paramLabel flavor
 * @paramLabel blockBufferOut
 */
export function CMVideoFormatDescriptionCopyAsBigEndianImageDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, videoFormatDescription: CoreMedia.CMFormatDescription, stringEncoding: Swift.UInt32, flavor: CoreMedia.CMImageDescriptionFlavor, blockBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel codecType
 * @paramLabel width
 * @paramLabel height
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreate(allocator: CoreFoundation.CFAllocator, codecType: Swift.UInt32, width: Swift.Int32, height: Swift.Int32, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel imageBuffer
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreateForImageBuffer(allocator: CoreFoundation.CFAllocator, imageBuffer: CoreVideo.CVBuffer, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianImageDescriptionBlockBuffer
 * @paramLabel stringEncoding
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreateFromBigEndianImageDescriptionBlockBuffer(allocator: CoreFoundation.CFAllocator, bigEndianImageDescriptionBlockBuffer: CoreMedia.CMBlockBuffer, stringEncoding: Swift.UInt32, flavor: CoreMedia.CMImageDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel bigEndianImageDescriptionData
 * @paramLabel size
 * @paramLabel stringEncoding
 * @paramLabel flavor
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreateFromBigEndianImageDescriptionData(allocator: CoreFoundation.CFAllocator, bigEndianImageDescriptionData: Swift.UnsafePointer<Swift.UInt8>, size: Swift.Int, stringEncoding: Swift.UInt32, flavor: CoreMedia.CMImageDescriptionFlavor, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel parameterSetCount
 * @paramLabel parameterSetPointers
 * @paramLabel parameterSetSizes
 * @paramLabel nalUnitHeaderLength
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreateFromH264ParameterSets(allocator: CoreFoundation.CFAllocator, parameterSetCount: Swift.Int, parameterSetPointers: Swift.UnsafePointer<Swift.UnsafePointer>, parameterSetSizes: Swift.UnsafePointer<Swift.Int>, nalUnitHeaderLength: Swift.Int32, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel parameterSetCount
 * @paramLabel parameterSetPointers
 * @paramLabel parameterSetSizes
 * @paramLabel nalUnitHeaderLength
 * @paramLabel extensions
 * @paramLabel formatDescriptionOut
 */
export function CMVideoFormatDescriptionCreateFromHEVCParameterSets(allocator: CoreFoundation.CFAllocator, parameterSetCount: Swift.Int, parameterSetPointers: Swift.UnsafePointer<Swift.UnsafePointer>, parameterSetSizes: Swift.UnsafePointer<Swift.Int>, nalUnitHeaderLength: Swift.Int32, extensions: CoreFoundation.CFDictionary, formatDescriptionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel originIsAtTopLeft
 */
export function CMVideoFormatDescriptionGetCleanAperture(param1: CoreMedia.CMFormatDescription, originIsAtTopLeft: Swift.Bool): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CMVideoFormatDescriptionGetDimensions(param1: CoreMedia.CMFormatDescription): CoreMedia.CMVideoDimensions;
export function CMVideoFormatDescriptionGetExtensionKeysCommonWithImageBuffers(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel parameterSetIndex
 * @paramLabel parameterSetPointerOut
 * @paramLabel parameterSetSizeOut
 * @paramLabel parameterSetCountOut
 * @paramLabel nalUnitHeaderLengthOut
 */
export function CMVideoFormatDescriptionGetH264ParameterSetAtIndex(param1: CoreMedia.CMFormatDescription, parameterSetIndex: Swift.Int, parameterSetPointerOut: Swift.UnsafeMutablePointer, parameterSetSizeOut: Swift.UnsafeMutablePointer<Swift.Int>, parameterSetCountOut: Swift.UnsafeMutablePointer<Swift.Int>, nalUnitHeaderLengthOut: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel parameterSetIndex
 * @paramLabel parameterSetPointerOut
 * @paramLabel parameterSetSizeOut
 * @paramLabel parameterSetCountOut
 * @paramLabel nalUnitHeaderLengthOut
 */
export function CMVideoFormatDescriptionGetHEVCParameterSetAtIndex(param1: CoreMedia.CMFormatDescription, parameterSetIndex: Swift.Int, parameterSetPointerOut: Swift.UnsafeMutablePointer, parameterSetSizeOut: Swift.UnsafeMutablePointer<Swift.Int>, parameterSetCountOut: Swift.UnsafeMutablePointer<Swift.Int>, nalUnitHeaderLengthOut: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel usePixelAspectRatio
 * @paramLabel useCleanAperture
 */
export function CMVideoFormatDescriptionGetPresentationDimensions(param1: CoreMedia.CMFormatDescription, usePixelAspectRatio: Swift.Bool, useCleanAperture: Swift.Bool): CoreFoundation.CGSize;
/**
 * @paramLabel _
 * @paramLabel imageBuffer
 */
export function CMVideoFormatDescriptionMatchesImageBuffer(param1: CoreMedia.CMFormatDescription, imageBuffer: CoreVideo.CVBuffer): Swift.Bool;
export var kCMAttachmentMode_ShouldNotPropagate: Swift.UInt32
export var kCMAttachmentMode_ShouldPropagate: Swift.UInt32
export var kCMAudioCodecType_AAC_AudibleProtected: Swift.UInt32
export var kCMAudioCodecType_AAC_LCProtected: Swift.UInt32
export var kCMAudioFormatDescriptionMask_All: Swift.UInt32
export var kCMAudioFormatDescriptionMask_ChannelLayout: Swift.UInt32
export var kCMAudioFormatDescriptionMask_Extensions: Swift.UInt32
export var kCMAudioFormatDescriptionMask_MagicCookie: Swift.UInt32
export var kCMAudioFormatDescriptionMask_StreamBasicDescription: Swift.UInt32
export var kCMBlockBufferAlwaysCopyDataFlag: Swift.UInt32
export var kCMBlockBufferAssureMemoryNowFlag: Swift.UInt32
export var kCMBlockBufferBadCustomBlockSourceErr: Swift.Int32
export var kCMBlockBufferBadLengthParameterErr: Swift.Int32
export var kCMBlockBufferBadOffsetParameterErr: Swift.Int32
export var kCMBlockBufferBadPointerParameterErr: Swift.Int32
export var kCMBlockBufferBlockAllocationFailedErr: Swift.Int32
export var kCMBlockBufferCustomBlockSourceVersion: Swift.UInt32
export var kCMBlockBufferDontOptimizeDepthFlag: Swift.UInt32
export var kCMBlockBufferEmptyBBufErr: Swift.Int32
export var kCMBlockBufferInsufficientSpaceErr: Swift.Int32
export var kCMBlockBufferNoErr: Swift.Int32
export var kCMBlockBufferPermitEmptyReferenceFlag: Swift.UInt32
export var kCMBlockBufferStructureAllocationFailedErr: Swift.Int32
export var kCMBlockBufferUnallocatedBlockErr: Swift.Int32
export var kCMBufferQueueError_AllocationFailed: Swift.Int32
export var kCMBufferQueueError_BadTriggerDuration: Swift.Int32
export var kCMBufferQueueError_CannotModifyQueueFromTriggerCallback: Swift.Int32
export var kCMBufferQueueError_EnqueueAfterEndOfData: Swift.Int32
export var kCMBufferQueueError_InvalidBuffer: Swift.Int32
export var kCMBufferQueueError_InvalidCMBufferCallbacksStruct: Swift.Int32
export var kCMBufferQueueError_InvalidTriggerCondition: Swift.Int32
export var kCMBufferQueueError_InvalidTriggerToken: Swift.Int32
export var kCMBufferQueueError_QueueIsFull: Swift.Int32
export var kCMBufferQueueError_RequiredParameterMissing: Swift.Int32
export var kCMBufferQueueTrigger_WhenBufferCountBecomesGreaterThan: Swift.Int32
export var kCMBufferQueueTrigger_WhenBufferCountBecomesLessThan: Swift.Int32
export var kCMBufferQueueTrigger_WhenDataBecomesReady: Swift.Int32
export var kCMBufferQueueTrigger_WhenDurationBecomesGreaterThan: Swift.Int32
export var kCMBufferQueueTrigger_WhenDurationBecomesGreaterThanOrEqualTo: Swift.Int32
export var kCMBufferQueueTrigger_WhenDurationBecomesGreaterThanOrEqualToAndBufferCountBecomesGreaterThan: Swift.Int32
export var kCMBufferQueueTrigger_WhenDurationBecomesLessThan: Swift.Int32
export var kCMBufferQueueTrigger_WhenDurationBecomesLessThanOrEqualTo: Swift.Int32
export var kCMBufferQueueTrigger_WhenEndOfDataReached: Swift.Int32
export var kCMBufferQueueTrigger_WhenMaxPresentationTimeStampChanges: Swift.Int32
export var kCMBufferQueueTrigger_WhenMinPresentationTimeStampChanges: Swift.Int32
export var kCMBufferQueueTrigger_WhenReset: Swift.Int32
export var kCMClockError_AllocationFailed: Swift.Int32
export var kCMClockError_InvalidParameter: Swift.Int32
export var kCMClockError_MissingRequiredParameter: Swift.Int32
export var kCMClockError_UnsupportedOperation: Swift.Int32
export var kCMClosedCaptionFormatType_ATSC: Swift.UInt32
export var kCMClosedCaptionFormatType_CEA608: Swift.UInt32
export var kCMClosedCaptionFormatType_CEA708: Swift.UInt32
export var kCMFormatDescriptionAlphaChannelMode_PremultipliedAlpha: CoreFoundation.CFString
export var kCMFormatDescriptionAlphaChannelMode_StraightAlpha: CoreFoundation.CFString
export var kCMFormatDescriptionBridgeError_AllocationFailed: Swift.Int32
export var kCMFormatDescriptionBridgeError_IncompatibleFormatDescription: Swift.Int32
export var kCMFormatDescriptionBridgeError_InvalidFormatDescription: Swift.Int32
export var kCMFormatDescriptionBridgeError_InvalidParameter: Swift.Int32
export var kCMFormatDescriptionBridgeError_InvalidSerializedSampleDescription: Swift.Int32
export var kCMFormatDescriptionBridgeError_InvalidSlice: Swift.Int32
export var kCMFormatDescriptionBridgeError_UnsupportedSampleDescriptionFlavor: Swift.Int32
export var kCMFormatDescriptionChromaLocation_Bottom: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_BottomLeft: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_Center: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_DV420: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_Left: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_Top: CoreFoundation.CFString
export var kCMFormatDescriptionChromaLocation_TopLeft: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_DCI_P3: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_EBU_3213: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_ITU_R_2020: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_ITU_R_709_2: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_P22: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_P3_D65: CoreFoundation.CFString
export var kCMFormatDescriptionColorPrimaries_SMPTE_C: CoreFoundation.CFString
export var kCMFormatDescriptionConformsToMPEG2VideoProfile: CoreFoundation.CFString
export var kCMFormatDescriptionError_AllocationFailed: Swift.Int32
export var kCMFormatDescriptionError_InvalidParameter: Swift.Int32
export var kCMFormatDescriptionError_ValueNotAvailable: Swift.Int32
export var kCMFormatDescriptionExtensionKey_MetadataKeyTable: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_AlphaChannelMode: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_AlternativeTransferCharacteristics: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_AmbientViewingEnvironment: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_AuxiliaryTypeInfo: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_BitsPerComponent: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_BytesPerRow: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ChromaLocationBottomField: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ChromaLocationTopField: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_CleanAperture: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ColorPrimaries: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ContainsAlphaChannel: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ContentLightLevelInfo: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_Depth: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_FieldCount: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_FieldDetail: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_FormatName: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_FullRangeVideo: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_GammaLevel: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_HorizontalFieldOfView: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ICCProfile: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_MasteringDisplayColorVolume: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_OriginalCompressionSettings: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_PixelAspectRatio: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_ProtectedContentOriginalFormat: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_RevisionLevel: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_SampleDescriptionExtensionAtoms: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_SpatialQuality: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_TemporalQuality: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_TransferFunction: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_Vendor: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_VerbatimISOSampleEntry: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_VerbatimImageDescription: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_VerbatimSampleDescription: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_Version: CoreFoundation.CFString
export var kCMFormatDescriptionExtension_YCbCrMatrix: CoreFoundation.CFString
export var kCMFormatDescriptionFieldDetail_SpatialFirstLineEarly: CoreFoundation.CFString
export var kCMFormatDescriptionFieldDetail_SpatialFirstLineLate: CoreFoundation.CFString
export var kCMFormatDescriptionFieldDetail_TemporalBottomFirst: CoreFoundation.CFString
export var kCMFormatDescriptionFieldDetail_TemporalTopFirst: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureHeight: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureHeightRational: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureHorizontalOffset: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureHorizontalOffsetRational: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureVerticalOffset: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureVerticalOffsetRational: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureWidth: CoreFoundation.CFString
export var kCMFormatDescriptionKey_CleanApertureWidthRational: CoreFoundation.CFString
export var kCMFormatDescriptionKey_PixelAspectRatioHorizontalSpacing: CoreFoundation.CFString
export var kCMFormatDescriptionKey_PixelAspectRatioVerticalSpacing: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_ITU_R_2020: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_ITU_R_2100_HLG: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_ITU_R_709_2: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_Linear: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_SMPTE_240M_1995: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_SMPTE_ST_2084_PQ: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_SMPTE_ST_428_1: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_UseGamma: CoreFoundation.CFString
export var kCMFormatDescriptionTransferFunction_sRGB: CoreFoundation.CFString
export var kCMFormatDescriptionVendor_Apple: CoreFoundation.CFString
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_2020: CoreFoundation.CFString
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_601_4: CoreFoundation.CFString
export var kCMFormatDescriptionYCbCrMatrix_ITU_R_709_2: CoreFoundation.CFString
export var kCMFormatDescriptionYCbCrMatrix_SMPTE_240M_1995: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_ConstraintIndicatorFlags: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_LevelIndex: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_ProfileCompatibilityFlags: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_ProfileIndex: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_ProfileSpace: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_TemporalLevel: CoreFoundation.CFString
export var kCMHEVCTemporalLevelInfoKey_TierFlag: CoreFoundation.CFString
export var kCMMPEG2VideoProfile_HDV_1080i50: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_1080i60: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_1080p24: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_1080p25: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_1080p30: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_720p24: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_720p25: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_720p30: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_720p50: Swift.Int32
export var kCMMPEG2VideoProfile_HDV_720p60: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_1080i50_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_1080i60_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_1080p24_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_1080p25_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_1080p30_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_720p24_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_720p25_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_720p30_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_720p50_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_EX_720p60_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_1080i50_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_1080i60_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_1080p24_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_1080p25_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_1080p30_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_540p: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_720p24_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_720p25_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_720p30_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_720p50_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD422_720p60_CBR50: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_1080i50_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_1080i60_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_1080p24_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_1080p25_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_1080p30_VBR35: Swift.Int32
export var kCMMPEG2VideoProfile_XDCAM_HD_540p: Swift.Int32
export var kCMMPEG2VideoProfile_XF: Swift.Int32
export var kCMMediaType_Audio: Swift.UInt32
export var kCMMediaType_ClosedCaption: Swift.UInt32
export var kCMMediaType_Metadata: Swift.UInt32
export var kCMMediaType_Muxed: Swift.UInt32
export var kCMMediaType_Subtitle: Swift.UInt32
export var kCMMediaType_Text: Swift.UInt32
export var kCMMediaType_TimeCode: Swift.UInt32
export var kCMMediaType_Video: Swift.UInt32
export var kCMMemoryPoolError_AllocationFailed: Swift.Int32
export var kCMMemoryPoolError_InvalidParameter: Swift.Int32
export var kCMMemoryPoolOption_AgeOutPeriod: CoreFoundation.CFString
export var kCMMetadataBaseDataType_AffineTransformF64: CoreFoundation.CFString
export var kCMMetadataBaseDataType_BMP: CoreFoundation.CFString
export var kCMMetadataBaseDataType_DimensionsF32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_Float32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_Float64: CoreFoundation.CFString
export var kCMMetadataBaseDataType_GIF: CoreFoundation.CFString
export var kCMMetadataBaseDataType_JPEG: CoreFoundation.CFString
export var kCMMetadataBaseDataType_JSON: CoreFoundation.CFString
export var kCMMetadataBaseDataType_PNG: CoreFoundation.CFString
export var kCMMetadataBaseDataType_PerspectiveTransformF64: CoreFoundation.CFString
export var kCMMetadataBaseDataType_PointF32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_PolygonF32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_PolylineF32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_RawData: CoreFoundation.CFString
export var kCMMetadataBaseDataType_RectF32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_SInt16: CoreFoundation.CFString
export var kCMMetadataBaseDataType_SInt32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_SInt64: CoreFoundation.CFString
export var kCMMetadataBaseDataType_SInt8: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UInt16: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UInt32: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UInt64: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UInt8: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UTF16: CoreFoundation.CFString
export var kCMMetadataBaseDataType_UTF8: CoreFoundation.CFString
export var kCMMetadataDataTypeRegistryError_AllocationFailed: Swift.Int32
export var kCMMetadataDataTypeRegistryError_BadDataTypeIdentifier: Swift.Int32
export var kCMMetadataDataTypeRegistryError_DataTypeAlreadyRegistered: Swift.Int32
export var kCMMetadataDataTypeRegistryError_MultipleConformingBaseTypes: Swift.Int32
export var kCMMetadataDataTypeRegistryError_RequiredParameterMissing: Swift.Int32
export var kCMMetadataDataTypeRegistryError_RequiresConformingBaseType: Swift.Int32
export var kCMMetadataDataType_QuickTimeMetadataDirection: CoreFoundation.CFString
export var kCMMetadataDataType_QuickTimeMetadataLocation_ISO6709: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_ConformingDataTypes: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_DataType: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_DataTypeNamespace: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_LanguageTag: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_LocalID: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_Namespace: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_SetupData: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_StructuralDependency: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionKey_Value: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_DataType: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_ExtendedLanguageTag: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_Identifier: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_SetupData: CoreFoundation.CFString
export var kCMMetadataFormatDescriptionMetadataSpecificationKey_StructuralDependency: CoreFoundation.CFString
export var kCMMetadataFormatDescription_StructuralDependencyKey_DependencyIsInvalidFlag: CoreFoundation.CFString
export var kCMMetadataFormatType_Boxed: Swift.UInt32
export var kCMMetadataFormatType_EMSG: Swift.UInt32
export var kCMMetadataFormatType_ICY: Swift.UInt32
export var kCMMetadataFormatType_ID3: Swift.UInt32
export var kCMMetadataIdentifierError_AllocationFailed: Swift.Int32
export var kCMMetadataIdentifierError_BadIdentifier: Swift.Int32
export var kCMMetadataIdentifierError_BadKey: Swift.Int32
export var kCMMetadataIdentifierError_BadKeyLength: Swift.Int32
export var kCMMetadataIdentifierError_BadKeySpace: Swift.Int32
export var kCMMetadataIdentifierError_BadKeyType: Swift.Int32
export var kCMMetadataIdentifierError_BadNumberKey: Swift.Int32
export var kCMMetadataIdentifierError_NoKeyValueAvailable: Swift.Int32
export var kCMMetadataIdentifierError_RequiredParameterMissing: Swift.Int32
export var kCMMetadataIdentifier_QuickTimeMetadataDirection_Facing: CoreFoundation.CFString
export var kCMMetadataIdentifier_QuickTimeMetadataLivePhotoStillImageTransform: CoreFoundation.CFString
export var kCMMetadataIdentifier_QuickTimeMetadataLivePhotoStillImageTransformReferenceDimensions: CoreFoundation.CFString
export var kCMMetadataIdentifier_QuickTimeMetadataLocation_ISO6709: CoreFoundation.CFString
export var kCMMetadataIdentifier_QuickTimeMetadataPreferredAffineTransform: CoreFoundation.CFString
export var kCMMetadataIdentifier_QuickTimeMetadataVideoOrientation: CoreFoundation.CFString
export var kCMMetadataKeySpace_HLSDateRange: CoreFoundation.CFString
export var kCMMetadataKeySpace_ID3: CoreFoundation.CFString
export var kCMMetadataKeySpace_ISOUserData: CoreFoundation.CFString
export var kCMMetadataKeySpace_Icy: CoreFoundation.CFString
export var kCMMetadataKeySpace_QuickTimeMetadata: CoreFoundation.CFString
export var kCMMetadataKeySpace_QuickTimeUserData: CoreFoundation.CFString
export var kCMMetadataKeySpace_iTunes: CoreFoundation.CFString
export var kCMMuxedStreamType_DV: Swift.UInt32
export var kCMMuxedStreamType_MPEG1System: Swift.UInt32
export var kCMMuxedStreamType_MPEG2Program: Swift.UInt32
export var kCMMuxedStreamType_MPEG2Transport: Swift.UInt32
export var kCMPersistentTrackID_Invalid: Swift.Int32
export var kCMPixelFormat_16BE555: Swift.UInt32
export var kCMPixelFormat_16BE565: Swift.UInt32
export var kCMPixelFormat_16LE555: Swift.UInt32
export var kCMPixelFormat_16LE5551: Swift.UInt32
export var kCMPixelFormat_16LE565: Swift.UInt32
export var kCMPixelFormat_24RGB: Swift.UInt32
export var kCMPixelFormat_32ARGB: Swift.UInt32
export var kCMPixelFormat_32BGRA: Swift.UInt32
export var kCMPixelFormat_422YpCbCr10: Swift.UInt32
export var kCMPixelFormat_422YpCbCr16: Swift.UInt32
export var kCMPixelFormat_422YpCbCr8: Swift.UInt32
export var kCMPixelFormat_422YpCbCr8_yuvs: Swift.UInt32
export var kCMPixelFormat_4444YpCbCrA8: Swift.UInt32
export var kCMPixelFormat_444YpCbCr10: Swift.UInt32
export var kCMPixelFormat_444YpCbCr8: Swift.UInt32
export var kCMPixelFormat_8IndexedGray_WhiteIsZero: Swift.UInt32
export var kCMSampleAttachmentKey_AudioIndependentSampleDecoderRefreshCount: CoreFoundation.CFString
export var kCMSampleAttachmentKey_CryptorSubsampleAuxiliaryData: CoreFoundation.CFString
export var kCMSampleAttachmentKey_DependsOnOthers: CoreFoundation.CFString
export var kCMSampleAttachmentKey_DisplayImmediately: CoreFoundation.CFString
export var kCMSampleAttachmentKey_DoNotDisplay: CoreFoundation.CFString
export var kCMSampleAttachmentKey_EarlierDisplayTimesAllowed: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HDR10PlusPerFrameData: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HEVCStepwiseTemporalSubLayerAccess: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HEVCSyncSampleNALUnitType: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HEVCTemporalLevelInfo: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HEVCTemporalSubLayerAccess: CoreFoundation.CFString
export var kCMSampleAttachmentKey_HasRedundantCoding: CoreFoundation.CFString
export var kCMSampleAttachmentKey_IsDependedOnByOthers: CoreFoundation.CFString
export var kCMSampleAttachmentKey_NotSync: CoreFoundation.CFString
export var kCMSampleAttachmentKey_PartialSync: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_CameraIntrinsicMatrix: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_DisplayEmptyMediaImmediately: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_DrainAfterDecoding: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_DroppedFrameReason: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_DroppedFrameReasonInfo: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_EmptyMedia: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_EndsPreviousSampleDuration: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_FillDiscontinuitiesWithSilence: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_ForceKeyFrame: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_GradualDecoderRefresh: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_PermanentEmptyMedia: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_PostNotificationWhenConsumed: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_ResetDecoderBeforeDecoding: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_ResumeOutput: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_Reverse: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_SampleReferenceByteOffset: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_SampleReferenceURL: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_SpeedMultiplier: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_StillImageLensStabilizationInfo: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_TransitionID: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_TrimDurationAtEnd: CoreFoundation.CFString
export var kCMSampleBufferAttachmentKey_TrimDurationAtStart: CoreFoundation.CFString
export var kCMSampleBufferConduitNotificationParameter_MaxUpcomingOutputPTS: CoreFoundation.CFString
export var kCMSampleBufferConduitNotificationParameter_MinUpcomingOutputPTS: CoreFoundation.CFString
export var kCMSampleBufferConduitNotificationParameter_ResumeTag: CoreFoundation.CFString
export var kCMSampleBufferConduitNotificationParameter_UpcomingOutputPTSRangeMayOverlapQueuedOutputPTSRange: CoreFoundation.CFString
export var kCMSampleBufferConduitNotification_InhibitOutputUntil: CoreFoundation.CFString
export var kCMSampleBufferConduitNotification_ResetOutput: CoreFoundation.CFString
export var kCMSampleBufferConduitNotification_UpcomingOutputPTSRangeChanged: CoreFoundation.CFString
export var kCMSampleBufferConsumerNotification_BufferConsumed: CoreFoundation.CFString
export var kCMSampleBufferDroppedFrameReasonInfo_CameraModeSwitch: CoreFoundation.CFString
export var kCMSampleBufferDroppedFrameReason_Discontinuity: CoreFoundation.CFString
export var kCMSampleBufferDroppedFrameReason_FrameWasLate: CoreFoundation.CFString
export var kCMSampleBufferDroppedFrameReason_OutOfBuffers: CoreFoundation.CFString
export var kCMSampleBufferError_AllocationFailed: Swift.Int32
export var kCMSampleBufferError_AlreadyHasDataBuffer: Swift.Int32
export var kCMSampleBufferError_ArrayTooSmall: Swift.Int32
export var kCMSampleBufferError_BufferHasNoSampleSizes: Swift.Int32
export var kCMSampleBufferError_BufferHasNoSampleTimingInfo: Swift.Int32
export var kCMSampleBufferError_BufferNotReady: Swift.Int32
export var kCMSampleBufferError_CannotSubdivide: Swift.Int32
export var kCMSampleBufferError_DataCanceled: Swift.Int32
export var kCMSampleBufferError_DataFailed: Swift.Int32
export var kCMSampleBufferError_InvalidEntryCount: Swift.Int32
export var kCMSampleBufferError_InvalidMediaFormat: Swift.Int32
export var kCMSampleBufferError_InvalidMediaTypeForOperation: Swift.Int32
export var kCMSampleBufferError_InvalidSampleData: Swift.Int32
export var kCMSampleBufferError_Invalidated: Swift.Int32
export var kCMSampleBufferError_RequiredParameterMissing: Swift.Int32
export var kCMSampleBufferError_SampleIndexOutOfRange: Swift.Int32
export var kCMSampleBufferError_SampleTimingInfoInvalid: Swift.Int32
export var kCMSampleBufferFlag_AudioBufferList_Assure16ByteAlignment: Swift.UInt32
export var kCMSampleBufferLensStabilizationInfo_Active: CoreFoundation.CFString
export var kCMSampleBufferLensStabilizationInfo_Off: CoreFoundation.CFString
export var kCMSampleBufferLensStabilizationInfo_OutOfRange: CoreFoundation.CFString
export var kCMSampleBufferLensStabilizationInfo_Unavailable: CoreFoundation.CFString
export var kCMSampleBufferNotificationParameter_OSStatus: CoreFoundation.CFString
export var kCMSampleBufferNotification_DataBecameReady: CoreFoundation.CFString
export var kCMSampleBufferNotification_DataFailed: CoreFoundation.CFString
export var kCMSimpleQueueError_AllocationFailed: Swift.Int32
export var kCMSimpleQueueError_ParameterOutOfRange: Swift.Int32
export var kCMSimpleQueueError_QueueIsFull: Swift.Int32
export var kCMSimpleQueueError_RequiredParameterMissing: Swift.Int32
export var kCMSubtitleFormatType_3GText: Swift.UInt32
export var kCMSubtitleFormatType_WebVTT: Swift.UInt32
export var kCMSyncError_AllocationFailed: Swift.Int32
export var kCMSyncError_InvalidParameter: Swift.Int32
export var kCMSyncError_MissingRequiredParameter: Swift.Int32
export var kCMSyncError_RateMustBeNonZero: Swift.Int32
export var kCMTextDisplayFlag_allSubtitlesForced: Swift.UInt32
export var kCMTextDisplayFlag_continuousKaraoke: Swift.UInt32
export var kCMTextDisplayFlag_fillTextRegion: Swift.UInt32
export var kCMTextDisplayFlag_forcedSubtitlesPresent: Swift.UInt32
export var kCMTextDisplayFlag_obeySubtitleFormatting: Swift.UInt32
export var kCMTextDisplayFlag_scrollDirectionMask: Swift.UInt32
export var kCMTextDisplayFlag_scrollDirection_bottomToTop: Swift.UInt32
export var kCMTextDisplayFlag_scrollDirection_leftToRight: Swift.UInt32
export var kCMTextDisplayFlag_scrollDirection_rightToLeft: Swift.UInt32
export var kCMTextDisplayFlag_scrollDirection_topToBottom: Swift.UInt32
export var kCMTextDisplayFlag_scrollIn: Swift.UInt32
export var kCMTextDisplayFlag_scrollOut: Swift.UInt32
export var kCMTextDisplayFlag_writeTextVertically: Swift.UInt32
export var kCMTextFormatDescriptionColor_Alpha: CoreFoundation.CFString
export var kCMTextFormatDescriptionColor_Blue: CoreFoundation.CFString
export var kCMTextFormatDescriptionColor_Green: CoreFoundation.CFString
export var kCMTextFormatDescriptionColor_Red: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_BackgroundColor: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_DefaultFontName: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_DefaultStyle: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_DefaultTextBox: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_DisplayFlags: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_FontTable: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_HorizontalJustification: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_TextJustification: CoreFoundation.CFString
export var kCMTextFormatDescriptionExtension_VerticalJustification: CoreFoundation.CFString
export var kCMTextFormatDescriptionRect_Bottom: CoreFoundation.CFString
export var kCMTextFormatDescriptionRect_Left: CoreFoundation.CFString
export var kCMTextFormatDescriptionRect_Right: CoreFoundation.CFString
export var kCMTextFormatDescriptionRect_Top: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_Ascent: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_EndChar: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_Font: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_FontFace: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_FontSize: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_ForegroundColor: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_Height: CoreFoundation.CFString
export var kCMTextFormatDescriptionStyle_StartChar: CoreFoundation.CFString
export var kCMTextFormatType_3GText: Swift.UInt32
export var kCMTextFormatType_QTText: Swift.UInt32
export var kCMTextJustification_bottom_right: Swift.Int8
export var kCMTextJustification_centered: Swift.Int8
export var kCMTextJustification_left_top: Swift.Int8
export var kCMTextMarkupAlignmentType_End: CoreFoundation.CFString
export var kCMTextMarkupAlignmentType_Left: CoreFoundation.CFString
export var kCMTextMarkupAlignmentType_Middle: CoreFoundation.CFString
export var kCMTextMarkupAlignmentType_Right: CoreFoundation.CFString
export var kCMTextMarkupAlignmentType_Start: CoreFoundation.CFString
export var kCMTextMarkupAttribute_Alignment: CoreFoundation.CFString
export var kCMTextMarkupAttribute_BackgroundColorARGB: CoreFoundation.CFString
export var kCMTextMarkupAttribute_BaseFontSizePercentageRelativeToVideoHeight: CoreFoundation.CFString
export var kCMTextMarkupAttribute_BoldStyle: CoreFoundation.CFString
export var kCMTextMarkupAttribute_CharacterBackgroundColorARGB: CoreFoundation.CFString
export var kCMTextMarkupAttribute_CharacterEdgeStyle: CoreFoundation.CFString
export var kCMTextMarkupAttribute_FontFamilyName: CoreFoundation.CFString
export var kCMTextMarkupAttribute_FontFamilyNameList: CoreFoundation.CFString
export var kCMTextMarkupAttribute_ForegroundColorARGB: CoreFoundation.CFString
export var kCMTextMarkupAttribute_GenericFontFamilyName: CoreFoundation.CFString
export var kCMTextMarkupAttribute_ItalicStyle: CoreFoundation.CFString
export var kCMTextMarkupAttribute_OrthogonalLinePositionPercentageRelativeToWritingDirection: CoreFoundation.CFString
export var kCMTextMarkupAttribute_RelativeFontSize: CoreFoundation.CFString
export var kCMTextMarkupAttribute_TextPositionPercentageRelativeToWritingDirection: CoreFoundation.CFString
export var kCMTextMarkupAttribute_UnderlineStyle: CoreFoundation.CFString
export var kCMTextMarkupAttribute_VerticalLayout: CoreFoundation.CFString
export var kCMTextMarkupAttribute_WritingDirectionSizePercentage: CoreFoundation.CFString
export var kCMTextMarkupCharacterEdgeStyle_Depressed: CoreFoundation.CFString
export var kCMTextMarkupCharacterEdgeStyle_DropShadow: CoreFoundation.CFString
export var kCMTextMarkupCharacterEdgeStyle_None: CoreFoundation.CFString
export var kCMTextMarkupCharacterEdgeStyle_Raised: CoreFoundation.CFString
export var kCMTextMarkupCharacterEdgeStyle_Uniform: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Casual: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Cursive: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Default: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Fantasy: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Monospace: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_MonospaceSansSerif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_MonospaceSerif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_ProportionalSansSerif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_ProportionalSerif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_SansSerif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_Serif: CoreFoundation.CFString
export var kCMTextMarkupGenericFontName_SmallCapital: CoreFoundation.CFString
export var kCMTextVerticalLayout_LeftToRight: CoreFoundation.CFString
export var kCMTextVerticalLayout_RightToLeft: CoreFoundation.CFString
export var kCMTimeCodeFlag_24HourMax: Swift.UInt32
export var kCMTimeCodeFlag_DropFrame: Swift.UInt32
export var kCMTimeCodeFlag_NegTimesOK: Swift.UInt32
export var kCMTimeCodeFormatDescriptionExtension_SourceReferenceName: CoreFoundation.CFString
export var kCMTimeCodeFormatDescriptionKey_LangCode: CoreFoundation.CFString
export var kCMTimeCodeFormatDescriptionKey_Value: CoreFoundation.CFString
export var kCMTimeCodeFormatType_Counter32: Swift.UInt32
export var kCMTimeCodeFormatType_Counter64: Swift.UInt32
export var kCMTimeCodeFormatType_TimeCode32: Swift.UInt32
export var kCMTimeCodeFormatType_TimeCode64: Swift.UInt32
export var kCMTimeEpochKey: CoreFoundation.CFString
export var kCMTimeFlagsKey: CoreFoundation.CFString
export var kCMTimeMappingSourceKey: CoreFoundation.CFString
export var kCMTimeMappingTargetKey: CoreFoundation.CFString
export var kCMTimeRangeDurationKey: CoreFoundation.CFString
export var kCMTimeRangeStartKey: CoreFoundation.CFString
export var kCMTimeScaleKey: CoreFoundation.CFString
export var kCMTimeValueKey: CoreFoundation.CFString
export var kCMTimebaseError_AllocationFailed: Swift.Int32
export var kCMTimebaseError_InvalidParameter: Swift.Int32
export var kCMTimebaseError_MissingRequiredParameter: Swift.Int32
export var kCMTimebaseError_ReadOnly: Swift.Int32
export var kCMTimebaseError_TimerIntervalTooShort: Swift.Int32
export var kCMTimebaseNotificationKey_EventTime: CoreFoundation.CFString
export var kCMTimebaseNotification_EffectiveRateChanged: CoreFoundation.CFString
export var kCMTimebaseNotification_TimeJumped: CoreFoundation.CFString
export var kCMVideoCodecType_422YpCbCr8: Swift.UInt32
export var kCMVideoCodecType_AV1: Swift.UInt32
export var kCMVideoCodecType_Animation: Swift.UInt32
export var kCMVideoCodecType_AppleProRes422: Swift.UInt32
export var kCMVideoCodecType_AppleProRes422HQ: Swift.UInt32
export var kCMVideoCodecType_AppleProRes422LT: Swift.UInt32
export var kCMVideoCodecType_AppleProRes422Proxy: Swift.UInt32
export var kCMVideoCodecType_AppleProRes4444: Swift.UInt32
export var kCMVideoCodecType_AppleProRes4444XQ: Swift.UInt32
export var kCMVideoCodecType_AppleProResRAW: Swift.UInt32
export var kCMVideoCodecType_AppleProResRAWHQ: Swift.UInt32
export var kCMVideoCodecType_Cinepak: Swift.UInt32
export var kCMVideoCodecType_DVCNTSC: Swift.UInt32
export var kCMVideoCodecType_DVCPAL: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD1080i50: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD1080i60: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD1080p25: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD1080p30: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD720p50: Swift.UInt32
export var kCMVideoCodecType_DVCPROHD720p60: Swift.UInt32
export var kCMVideoCodecType_DVCPro50NTSC: Swift.UInt32
export var kCMVideoCodecType_DVCPro50PAL: Swift.UInt32
export var kCMVideoCodecType_DVCProPAL: Swift.UInt32
export var kCMVideoCodecType_DepthHEVC: Swift.UInt32
export var kCMVideoCodecType_DisparityHEVC: Swift.UInt32
export var kCMVideoCodecType_DolbyVisionHEVC: Swift.UInt32
export var kCMVideoCodecType_H263: Swift.UInt32
export var kCMVideoCodecType_H264: Swift.UInt32
export var kCMVideoCodecType_HEVC: Swift.UInt32
export var kCMVideoCodecType_HEVCWithAlpha: Swift.UInt32
export var kCMVideoCodecType_JPEG: Swift.UInt32
export var kCMVideoCodecType_JPEG_OpenDML: Swift.UInt32
export var kCMVideoCodecType_MPEG1Video: Swift.UInt32
export var kCMVideoCodecType_MPEG2Video: Swift.UInt32
export var kCMVideoCodecType_MPEG4Video: Swift.UInt32
export var kCMVideoCodecType_SorensonVideo: Swift.UInt32
export var kCMVideoCodecType_SorensonVideo3: Swift.UInt32
export var kCMVideoCodecType_VP9: Swift.UInt32
/**
 * @paramLabel _
 * @paramLabel timebaseTime
 * @paramLabel immediateMasterTime
 */
export function CMTimebaseSetAnchorTime(param1: CoreMedia.CMTimebase, timebaseTime: CoreMedia.CMTime, immediateMasterTime: CoreMedia.CMTime): void;
/**
 * @paramLabel _
 * @paramLabel rate
 * @paramLabel anchorTime
 * @paramLabel immediateMasterTime
 */
export function CMTimebaseSetRateAndAnchorTime(param1: CoreMedia.CMTimebase, rate: Swift.Double, anchorTime: CoreMedia.CMTime, immediateMasterTime: CoreMedia.CMTime): void;
/**
 * @paramLabel _
 */
export function CMTIMERANGE_IS_VALID(param1: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIMERANGE_IS_INVALID(param1: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIMERANGE_IS_INDEFINITE(param1: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIMERANGE_IS_EMPTY(param1: CoreMedia.CMTimeRange): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_VALID(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_INVALID(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_POSITIVEINFINITY(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_NEGATIVEINFINITY(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_INDEFINITE(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_IS_NUMERIC(param1: CoreMedia.CMTime): Swift.Bool;
/**
 * @paramLabel _
 */
export function CMTIME_HAS_BEEN_ROUNDED(param1: CoreMedia.CMTime): Swift.Bool;
export var CMITEMCOUNT_MAX: Swift.Int
export var CMTIMEBASE_USE_SOURCE_TERMINOLOGY: Swift.Int32
export var COREMEDIA_CMBASECLASS_VERSION_IS_POINTER_ALIGNED: Swift.Bool
export var COREMEDIA_DECLARE_BRIDGED_TYPES: Swift.Bool
export var COREMEDIA_DECLARE_NULLABILITY: Swift.Bool
export var COREMEDIA_DECLARE_NULLABILITY_BEGIN_END: Swift.Bool
export var COREMEDIA_DECLARE_RELEASES_ARGUMENT: Swift.Bool
export var COREMEDIA_DECLARE_RETURNS_NOT_RETAINED_ON_PARAMETERS: Swift.Bool
export var COREMEDIA_DECLARE_RETURNS_RETAINED: Swift.Bool
export var COREMEDIA_DECLARE_RETURNS_RETAINED_BLOCK: Swift.Bool
export var COREMEDIA_DECLARE_RETURNS_RETAINED_ON_PARAMETERS: Swift.Bool
export var COREMEDIA_FALSE: Swift.Bool
export var COREMEDIA_TRUE: Swift.Bool
export var COREMEDIA_USE_ALIGNED_CMBASECLASS_VERSION: Swift.Bool
export var COREMEDIA_USE_DERIVED_ENUMS_FOR_CONSTANTS: Swift.Bool
export var kCMTimeMaxTimescale: Swift.Int