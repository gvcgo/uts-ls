import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Self from 'Self';

export interface Regressor<Regressor, Self.Output> extends Transformer{
    /**
     * @paramLabel from
     */
    prediction<Regressor>(from: Self.Input): Self.Output;
    /**
     * @paramLabel from
     */
    prediction<Regressor, S>(from: S): Self.Output[];
}