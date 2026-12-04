import * as Combine from 'Combine';
import * as Swift from 'Swift';

export class LoadRequest<Output>{
    result: Swift.Result<Output, Error>
    /**
     * @paramLabel _
     */
    subscribe<Output = S.Input, S>(param1: S): void;
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, S>(subscriber: S): void;
}