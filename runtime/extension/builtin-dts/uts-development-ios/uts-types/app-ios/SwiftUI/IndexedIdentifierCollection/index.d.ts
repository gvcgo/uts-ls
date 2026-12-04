export * from "./Element"

import * as Swift from 'Swift';
import * as Base from 'Base';

export class IndexedIdentifierCollection<Base, ID>{
    startIndex: Base.Index
    endIndex: Base.Index
    /**
     * @paramLabel after
     */
    index<Base, ID>(after: Base.Index): Base.Index;
    /**
     * @paramLabel before
     */
    index<Base, ID>(before: Base.Index): Base.Index;
}