import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export interface EstimatorEncoder{
    /**
     * @paramLabel _
     */
    encode<EstimatorEncoder, T>(param1: T): void;
    /**
     * @paramLabel _
     */
    encodeOptimizer<EstimatorEncoder, T>(param1: T): void;
}