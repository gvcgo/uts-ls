import * as Combine from 'Combine';

/**
 * A publisher that awaits subscription before running the supplied closure to create a publisher for the new subscriber.
 */
export class Deferred<DeferredPublisher>{
    /**
     * The closure to execute when this deferred publisher receives a subscription.
     */
    createPublisher: (param0: void)=> DeferredPublisher
    /**
     * Creates a deferred publisher.
     * @paramLabel createPublisher
     */
    constructor<DeferredPublisher>(createPublisher: (param0: void)=> DeferredPublisher);
    /**
     * @paramLabel subscriber
     */
    receive<DeferredPublisher, S>(subscriber: S): void;
}