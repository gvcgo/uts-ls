import * as Swift from 'Swift';
import * as Combine from 'Combine';
import * as Self from 'Self';

export interface TopLevelDecoder{
    /**
     * @paramLabel _
     * @paramLabel from
     */
    decode<TopLevelDecoder, T>(param1: T, from: Self.Input): T;
}