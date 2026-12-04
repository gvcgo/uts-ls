import * as ObjectiveC from 'ObjectiveC';

/**
 * An abstract base class for building series samples.
 */
export class HKSeriesBuilder extends ObjectiveC.NSObject{
    /**
     * Invalidates the builder and discards the collected data.
     */
    discard(): void;
}