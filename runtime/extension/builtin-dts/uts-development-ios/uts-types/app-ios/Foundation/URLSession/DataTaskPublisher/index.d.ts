import * as Combine from 'Combine';
import * as Foundation from 'Foundation';

export namespace URLSession{
    /**
     * A publisher that delivers the results of performing URL session data tasks.
     */
    export class DataTaskPublisher{
        /**
         * The URL request performed by the data task associated with this publisher.
         */
        request: Foundation.URLRequest
        /**
         * The URL session that performs the data task associated with this publisher.
         */
        session: Foundation.URLSession
        /**
         * Creates a data task publisher from the provided URL request and URL session.
         * @paramLabel request
         * @paramLabel session
         */
        constructor(request: Foundation.URLRequest, session: Foundation.URLSession);
        /**
         * @paramLabel subscriber
         */
        receive<S, S.Input == (data, response>(subscriber: S): void;
    }
}