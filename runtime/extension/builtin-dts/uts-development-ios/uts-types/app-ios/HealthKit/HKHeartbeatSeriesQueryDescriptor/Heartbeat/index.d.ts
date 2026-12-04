import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

export namespace HKHeartbeatSeriesQueryDescriptor{
    /**
     * Data about an individual heartbeat.
     */
    export class Heartbeat{
        timeIntervalSinceStart: Swift.Double
        precededByGap: Swift.Bool
        /**
         * Hashes the essential components of the heartbeat by passing them into the given hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hashed value for the heartbeat.
         */
        hashValue: Swift.Int
    }
}