import * as CoreSpotlight from 'CoreSpotlight';
import * as Swift from 'Swift';

export namespace CSSearchQuery{
    export namespace Results{
        export class Item{
            /**
             * The stable identity of the entity associated with this instance.
             */
            id: Swift.String
            item: CoreSpotlight.CSSearchableItem
            /**
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            hashValue: Swift.Int
        }
    }
}