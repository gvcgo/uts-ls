import * as Swift from 'Swift';
import * as Charts from 'Charts';
import * as Self from 'Self';

export interface Plottable<Self.PrimitivePlottable>{
    primitivePlottable: Self.PrimitivePlottable
    /**
     * @paramLabel primitivePlottable
     */
    constructor<Plottable>(primitivePlottable: Self.PrimitivePlottable);
    primitivePlottable: Swift.String
    /**
     * @paramLabel primitivePlottable
     */
    constructor<Plottable>(primitivePlottable: Self.RawValue);
}