export * from "./ComponentParseStrategy"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace URL{
    export class ParseStrategy{
        /**
         * @paramLabel scheme
         * @paramLabel user
         * @paramLabel password
         * @paramLabel host
         * @paramLabel port
         * @paramLabel path
         * @paramLabel query
         * @paramLabel fragment
         */
        constructor(scheme: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, user: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, password: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, host: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, port: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.Int>, path: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, query: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>, fragment: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * @paramLabel _
         */
        scheme(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        user(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        password(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        host(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        port(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.Int>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        path(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        query(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        fragment(param1: Foundation.URL.ParseStrategy.ComponentParseStrategy<Swift.String>): Foundation.URL.ParseStrategy;
        /**
         * @paramLabel _
         */
        parse(param1: Swift.String): Foundation.URL;
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.URL];
    }
}