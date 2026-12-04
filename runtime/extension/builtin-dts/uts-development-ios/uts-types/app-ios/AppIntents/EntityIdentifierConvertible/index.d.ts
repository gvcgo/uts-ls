import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';

export interface EntityIdentifierConvertible{
    entityIdentifierString: Swift.String
    /**
     * @paramLabel for
     */
}

export namespace EntityIdentifierConvertible{
    export function entityIdentifier<EntityIdentifierConvertible>(_for: Swift.String): EntityIdentifierConvertible;
}