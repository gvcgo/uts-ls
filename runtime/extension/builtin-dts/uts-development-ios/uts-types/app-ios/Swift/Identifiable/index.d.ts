import * as Swift from 'Swift';
import * as Self from 'Self';

export interface Identifiable<Self.ID>{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Self.ID
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.ObjectIdentifier
}