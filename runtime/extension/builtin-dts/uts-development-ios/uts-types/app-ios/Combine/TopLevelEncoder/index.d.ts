import * as Swift from 'Swift';
import * as Combine from 'Combine';
import * as Self from 'Self';

export interface TopLevelEncoder{
    /**
     * @paramLabel _
     */
    encode<TopLevelEncoder, T>(param1: T): Self.Output;
}