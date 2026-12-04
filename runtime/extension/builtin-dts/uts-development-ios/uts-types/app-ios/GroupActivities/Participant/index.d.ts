import * as GroupActivities from 'GroupActivities';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An active participant in a group session.
 */
export class Participant{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Foundation.UUID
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
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}