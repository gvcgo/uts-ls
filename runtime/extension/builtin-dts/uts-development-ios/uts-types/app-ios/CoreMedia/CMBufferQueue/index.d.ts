export * from "./Buffers"
export * from "./TriggerCondition"
export * from "./Error"
export * from "./Handlers"

import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An object that provides a queue of timed buffers.
 */
export class CMBufferQueue{
    /**
     * Enqueues a buffer to the queue.
     * @paramLabel _
     */
    enqueue(param1: AnyObject): void;
    /**
     * Dequeues a buffer from the queue.
     */
    dequeue(): AnyObject;
    /**
     * Dequeues a buffer from the queue, if it’s ready.
     */
    dequeueIfDataReady(): AnyObject;
    /**
     * The element at the head of the queue.
     */
    head: AnyObject
    /**
     * A Boolean value that indicates whether the queue contains buffers.
     */
    isEmpty: Swift.Bool
    /**
     * Marks a buffer as being at the end of its data.
     */
    markEndOfData(): void;
    /**
     * A Boolean value that indicates whether the buffer has its end-of-data state set.
     */
    containsEndOfData: Swift.Bool
    /**
     * A Boolean value that indicates whether that queue is at the end of its data.
     */
    isAtEndOfData: Swift.Bool
    /**
     * Resets a buffer with a callback block.
     */
    reset(): void;
    /**
     * Resets a buffer with a callback block.
     * @paramLabel _
     */
    reset(param1: (param0: (AnyObject))=> void): void;
    /**
     * The count of buffers in the queue.
     */
    bufferCount: Swift.Int
    /**
     * The sum of all durations of buffers in the queue.
     */
    duration: CoreMedia.CMTime
    /**
     * The earliest decode timestamp.
     */
    minDecodeTimeStamp: CoreMedia.CMTime
    /**
     * The decode timestamp of the first buffer in the queue.
     */
    firstDecodeTimeStamp: CoreMedia.CMTime
    /**
     * The earliest presentation timestamp.
     */
    minPresentationTimeStamp: CoreMedia.CMTime
    /**
     * The presentation timestamp of the first buffer in the queue.
     */
    firstPresentationTimeStamp: CoreMedia.CMTime
    /**
     * The greatest presentation timestamp.
     */
    maxPresentationTimeStamp: CoreMedia.CMTime
    /**
     * The greatest end presentation timestamp.
     */
    endPresentationTimeStamp: CoreMedia.CMTime
    /**
     * The total size of all buffers in the queue.
     */
    totalSize: Swift.Int
    /**
     * Installs a trigger on the queue.
     * @paramLabel condition
     * @paramLabel _
     */
    installTrigger(condition: CoreMedia.CMBufferQueue.TriggerCondition, param2: (param0: (Swift.OpaquePointer))=> void): Swift.OpaquePointer;
    /**
     * Removes a trigger from the queue.
     * @paramLabel _
     */
    removeTrigger(param1: Swift.OpaquePointer): void;
    /**
     * Tests a trigger condition.
     * @paramLabel _
     */
    testTrigger(param1: Swift.OpaquePointer): Swift.Bool;
    /**
     * The buffers that the queue contains.
     */
    buffers: CoreMedia.CMBufferQueue.Buffers
    /**
     * Sets validation handler for the queue to call before enqueuing buffers.
     * @paramLabel _
     */
    setValidationHandler(param1: (param0: [CoreMedia.CMBufferQueue, AnyObject])=> void): void;
    /**
     * The type identifier for this object.
     */
    static typeID: Swift.UInt
}