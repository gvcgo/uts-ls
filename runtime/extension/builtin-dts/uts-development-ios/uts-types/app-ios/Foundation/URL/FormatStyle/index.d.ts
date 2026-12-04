export * from "./HostDisplayOption"
export * from "./ComponentDisplayOption"
export * from "./Component"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace URL{
    export class FormatStyle{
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
        constructor(scheme: Foundation.URL.FormatStyle.ComponentDisplayOption, user: Foundation.URL.FormatStyle.ComponentDisplayOption, password: Foundation.URL.FormatStyle.ComponentDisplayOption, host: Foundation.URL.FormatStyle.HostDisplayOption, port: Foundation.URL.FormatStyle.ComponentDisplayOption, path: Foundation.URL.FormatStyle.ComponentDisplayOption, query: Foundation.URL.FormatStyle.ComponentDisplayOption, fragment: Foundation.URL.FormatStyle.ComponentDisplayOption);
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
        scheme(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        user(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        password(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        host(param1: Foundation.URL.FormatStyle.HostDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        port(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        path(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        query(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        /**
         * @paramLabel _
         */
        fragment(param1: Foundation.URL.FormatStyle.ComponentDisplayOption): Foundation.URL.FormatStyle;
        parseStrategy: Foundation.URL.ParseStrategy
        /**
         * @paramLabel _
         */
        format(param1: Foundation.URL): Swift.String;
    }
}