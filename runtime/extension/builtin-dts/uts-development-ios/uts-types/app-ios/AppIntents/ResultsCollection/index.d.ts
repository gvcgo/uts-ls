import * as Self from 'Self';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export interface ResultsCollection<Self.Result>{
    promptLabel: Foundation.LocalizedStringResource
    usesIndexedCollation: Swift.Bool
    items: Self.Result.ValueType[]
}

export namespace ResultsCollection{
    export var empty: ResultsCollection
}