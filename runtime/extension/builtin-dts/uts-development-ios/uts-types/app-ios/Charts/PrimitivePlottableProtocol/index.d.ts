import * as Charts from 'Charts';
import * as Self from 'Self';

export interface PrimitivePlottableProtocol<PrimitivePlottableProtocol = Self.PrimitivePlottable> extends Plottable{
    primitivePlottable: PrimitivePlottableProtocol
    /**
     * @paramLabel primitivePlottable
     */
    constructor<PrimitivePlottableProtocol>(primitivePlottable: Self.PrimitivePlottable);
}