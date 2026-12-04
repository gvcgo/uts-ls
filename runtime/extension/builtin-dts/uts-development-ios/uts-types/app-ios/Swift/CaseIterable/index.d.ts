import * as Self from 'Self';

export interface CaseIterable<CaseIterable = Self.AllCases.Element, Self.AllCases>{
    /**
     * A collection of all values of this type.
     */
}

export namespace CaseIterable{
    export var allCases: Self.AllCases
}