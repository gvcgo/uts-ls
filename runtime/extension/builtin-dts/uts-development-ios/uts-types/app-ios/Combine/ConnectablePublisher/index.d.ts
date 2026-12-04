import * as Combine from 'Combine';

export interface ConnectablePublisher<ConnectablePublisher> extends Publisher{
    /**
     * Connects to the publisher, allowing it to produce elements, and returns an instance with which to cancel publishing.
     */
    connect<ConnectablePublisher>(): Combine.Cancellable;
    /**
     * Automates the process of connecting or disconnecting from this connectable publisher.
     */
    autoconnect<ConnectablePublisher>(): Combine.Publishers.Autoconnect<ConnectablePublisher>;
}