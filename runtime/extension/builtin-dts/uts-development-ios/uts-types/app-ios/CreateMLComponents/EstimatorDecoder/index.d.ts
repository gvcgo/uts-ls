import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export interface EstimatorDecoder{
    /**
     * @paramLabel _
     */
    decode<EstimatorDecoder, T>(param1: T): T;
    /**
     * @paramLabel _
     */
    decodeOptimizer<EstimatorDecoder, T>(param1: T): T;
}