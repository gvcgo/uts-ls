import * as Combine from 'Combine';

/**
 * A publisher that publishes changes from observable objects.
 */
export class ObservableObjectPublisher{
    /**
     * Creates an observable object publisher instance.
     */
    constructor();
    /**
     * @paramLabel subscriber
     */
    receive<S>(subscriber: S): void;
    /**
     * Sends the changed value to the downstream subscriber.
     */
    send(): void;
}