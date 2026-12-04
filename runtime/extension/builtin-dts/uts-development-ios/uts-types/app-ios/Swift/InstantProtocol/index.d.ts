import * as Swift from 'Swift';
import * as Self from 'Self';

export interface InstantProtocol<InstantProtocol, Self.Duration> extends Sendable, Hashable, Equatable, Comparable{
    /**
     * @paramLabel by
     */
    advanced<InstantProtocol>(by: Self.Duration): InstantProtocol;
    /**
     * @paramLabel to
     */
    duration<InstantProtocol>(to: InstantProtocol): Self.Duration;
}