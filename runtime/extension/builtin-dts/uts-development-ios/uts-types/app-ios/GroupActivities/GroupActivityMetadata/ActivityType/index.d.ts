import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

export namespace GroupActivityMetadata{
    /**
     * Constants that indicate the group activity’s type to the system.
     */
    export class ActivityType{
        /**
         * A generic activity.
         */
        static generic: GroupActivities.GroupActivityMetadata.ActivityType
        /**
         * A shared listening activity, such as listening to music together.
         */
        static listenTogether: GroupActivities.GroupActivityMetadata.ActivityType
        /**
         * A shared watching activity, such as watching an episode of a television show together.
         */
        static watchTogether: GroupActivities.GroupActivityMetadata.ActivityType
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}