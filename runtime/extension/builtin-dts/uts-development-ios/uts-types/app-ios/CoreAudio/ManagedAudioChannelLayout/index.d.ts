export * from "./ChannelDescriptions"

import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as CoreAudio from 'CoreAudio';

export class ManagedAudioChannelLayout{
    /**
     * @paramLabel audioChannelLayoutPointer
     * @paramLabel deallocator
     */
    constructor(audioChannelLayoutPointer: CoreAudioTypes.AudioChannelLayout.UnsafePointer, deallocator: (param0: (CoreAudioTypes.AudioChannelLayout.UnsafePointer))=> void);
    /**
     * @paramLabel tag
     */
    constructor(tag: Swift.UInt32);
    /**
     * @paramLabel maximumDescriptions
     */
    constructor(maximumDescriptions: Swift.Int);
    /**
     * @paramLabel channelDescriptions
     */
    constructor(channelDescriptions: CoreAudioTypes.AudioChannelDescription[]);
    tag: Swift.UInt32
    bitmap: CoreAudioTypes.AudioChannelBitmap
    setAllToUnknown(): void;
    channelDescriptions: CoreAudio.ManagedAudioChannelLayout.ChannelDescriptions
    sizeInBytes: Swift.Int
    numberOfChannels: Swift.Int
    /**
     * @paramLabel _
     */
    withUnsafePointer<Result>(param1: (param0: (Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>))=> Result): Result;
    /**
     * @paramLabel _
     */
    withUnsafeMutablePointer<Result>(param1: (param0: (Swift.UnsafeMutablePointer<CoreAudioTypes.AudioChannelLayout>))=> Result): Result;
}