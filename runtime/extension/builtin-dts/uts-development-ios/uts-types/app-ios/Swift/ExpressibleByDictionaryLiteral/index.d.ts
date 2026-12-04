import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByDictionaryLiteral{
    /**
     * Creates an instance initialized with the given key-value pairs.
     * @paramLabel dictionaryLiteral
     */
    constructor<ExpressibleByDictionaryLiteral>(dictionaryLiteral: [Self.Key, Self.Value][]);
}