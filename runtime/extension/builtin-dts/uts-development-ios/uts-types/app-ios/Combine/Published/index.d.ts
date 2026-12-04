export * from "./Publisher"

import * as Combine from 'Combine';

/**
 * A type that publishes a property marked with an attribute.
 */
export class Published<Value>{
    /**
     * Creates the published instance with an initial wrapped value.
     * @paramLabel wrappedValue
     */
    constructor<Value>(wrappedValue: Value);
    /**
     * Creates the published instance with an initial wrapped value.
     * @paramLabel initialValue
     */
    constructor<Value>(initialValue: Value);
    /**
     * The property for which this instance exposes a publisher.
     */
    projectedValue: Combine.Published
}