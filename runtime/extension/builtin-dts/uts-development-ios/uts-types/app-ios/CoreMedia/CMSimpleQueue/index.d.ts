export * from "./Error"

import * as Swift from 'Swift';

/**
 * An object that provides a simple lockless queue of elements.
 */
export class CMSimpleQueue{
    /**
     * The type identifier of sample buffer objects.
     */
    static typeID: Swift.UInt
    /**
     * Enqueues an element in the queue.
     * @paramLabel _
     */
    enqueue(param1: Swift.UnsafeRawPointer): void;
    /**
     * Dequeues an element from the queue.
     */
    dequeue(): Swift.UnsafeRawPointer;
    /**
     * The head element in the queue.
     */
    head: Swift.UnsafeRawPointer
    /**
     * Resets the queue.
     */
    reset(): void;
    /**
     * The number of elements that a queue can hold.
     */
    capacity: Swift.Int
    /**
     * The number of elements currently in the queue.
     */
    count: Swift.Int
    /**
     * The fullness of a queue as a percentage of its capacity.
     */
    fullness: Swift.Float
}