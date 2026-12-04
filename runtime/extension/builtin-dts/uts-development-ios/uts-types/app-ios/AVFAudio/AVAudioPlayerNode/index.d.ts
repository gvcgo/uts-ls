import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object for scheduling the playback of buffers or segments of audio files.
 */
export class AVAudioPlayerNode extends AVFAudio.AVAudioNode{
    /**
     * Creates an initialized audio player node.
     */
    constructor();
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, completionHandler: (param0: void)=> void): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType, completionHandler: (param0: (AVFAudio.AVAudioPlayerNodeCompletionCallbackType))=> void): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel completionCallbackType
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType): AVFAudio.AVAudioPlayerNodeCompletionCallbackType;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel options
     * @paramLabel completionHandler
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime, options: AVFAudio.AVAudioPlayerNodeBufferOptions, completionHandler: (param0: void)=> void): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel options
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime, options: AVFAudio.AVAudioPlayerNodeBufferOptions): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel options
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime, options: AVFAudio.AVAudioPlayerNodeBufferOptions, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType, completionHandler: (param0: (AVFAudio.AVAudioPlayerNodeCompletionCallbackType))=> void): void;
    /**
     * Schedules the playing samples from an audio buffer with the callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel options
     * @paramLabel completionCallbackType
     */
    scheduleBuffer(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime, options: AVFAudio.AVAudioPlayerNodeBufferOptions, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType): AVFAudio.AVAudioPlayerNodeCompletionCallbackType;
    /**
     * Schedules the playing of an entire audio file with a callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel completionHandler
     */
    scheduleFile(param1: AVFAudio.AVAudioFile, at: AVFAudio.AVAudioTime, completionHandler: (param0: void)=> void): void;
    /**
     * Schedules the playing of an entire audio file with a callback option you specify.
     * @paramLabel _
     * @paramLabel at
     */
    scheduleFile(param1: AVFAudio.AVAudioFile, at: AVFAudio.AVAudioTime): void;
    /**
     * Schedules the playing of an entire audio file with a callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleFile(param1: AVFAudio.AVAudioFile, at: AVFAudio.AVAudioTime, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType, completionHandler: (param0: (AVFAudio.AVAudioPlayerNodeCompletionCallbackType))=> void): void;
    /**
     * Schedules the playing of an entire audio file with a callback option you specify.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel completionCallbackType
     */
    scheduleFile(param1: AVFAudio.AVAudioFile, at: AVFAudio.AVAudioTime, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType): AVFAudio.AVAudioPlayerNodeCompletionCallbackType;
    /**
     * Schedules the playing of an audio file segment with a callback option you specify.
     * @paramLabel _
     * @paramLabel startingFrame
     * @paramLabel frameCount
     * @paramLabel at
     * @paramLabel completionHandler
     */
    scheduleSegment(param1: AVFAudio.AVAudioFile, startingFrame: Swift.Int64, frameCount: Swift.UInt32, at: AVFAudio.AVAudioTime, completionHandler: (param0: void)=> void): void;
    /**
     * Schedules the playing of an audio file segment with a callback option you specify.
     * @paramLabel _
     * @paramLabel startingFrame
     * @paramLabel frameCount
     * @paramLabel at
     */
    scheduleSegment(param1: AVFAudio.AVAudioFile, startingFrame: Swift.Int64, frameCount: Swift.UInt32, at: AVFAudio.AVAudioTime): void;
    /**
     * Schedules the playing of an audio file segment with a callback option you specify.
     * @paramLabel _
     * @paramLabel startingFrame
     * @paramLabel frameCount
     * @paramLabel at
     * @paramLabel completionCallbackType
     * @paramLabel completionHandler
     */
    scheduleSegment(param1: AVFAudio.AVAudioFile, startingFrame: Swift.Int64, frameCount: Swift.UInt32, at: AVFAudio.AVAudioTime, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType, completionHandler: (param0: (AVFAudio.AVAudioPlayerNodeCompletionCallbackType))=> void): void;
    /**
     * Schedules the playing of an audio file segment with a callback option you specify.
     * @paramLabel _
     * @paramLabel startingFrame
     * @paramLabel frameCount
     * @paramLabel at
     * @paramLabel completionCallbackType
     */
    scheduleSegment(param1: AVFAudio.AVAudioFile, startingFrame: Swift.Int64, frameCount: Swift.UInt32, at: AVFAudio.AVAudioTime, completionCallbackType: AVFAudio.AVAudioPlayerNodeCompletionCallbackType): AVFAudio.AVAudioPlayerNodeCompletionCallbackType;
    /**
     * Clears all of the node’s events you schedule and stops playback.
     */
    stop(): void;
    /**
     * Prepares the file regions or buffers you schedule for playback.
     * @paramLabel withFrameCount
     */
    prepare(withFrameCount: Swift.UInt32): void;
    /**
     * Starts or resumes playback at a time you specify.
     */
    play(): void;
    /**
     * Starts or resumes playback at a time you specify.
     * @paramLabel at
     */
    play(at: AVFAudio.AVAudioTime): void;
    /**
     * Pauses the node’s playback.
     */
    pause(): void;
    /**
     * Converts from player time to node time.
     * @paramLabel forPlayerTime
     */
    nodeTime(forPlayerTime: AVFAudio.AVAudioTime): AVFAudio.AVAudioTime;
    /**
     * Converts from node time to player time.
     * @paramLabel forNodeTime
     */
    playerTime(forNodeTime: AVFAudio.AVAudioTime): AVFAudio.AVAudioTime;
    /**
     * A Boolean value that indicates whether the player is playing.
     */
    isPlaying: Swift.Bool
}