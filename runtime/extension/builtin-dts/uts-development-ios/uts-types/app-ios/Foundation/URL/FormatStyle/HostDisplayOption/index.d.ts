import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace URL{
    export namespace FormatStyle{
        export class HostDisplayOption{
            description: Swift.String
            static always: Foundation.URL.FormatStyle.HostDisplayOption
            static never: Foundation.URL.FormatStyle.HostDisplayOption
            /**
             * @paramLabel _
             * @paramLabel matches
             */
            static displayWhen(param1: Foundation.URL.FormatStyle.Component, matches: Swift.Set<Swift.String>): Foundation.URL.FormatStyle.HostDisplayOption;
            /**
             * @paramLabel _
             * @paramLabel matches
             */
            static omitWhen(param1: Foundation.URL.FormatStyle.Component, matches: Swift.Set<Swift.String>): Foundation.URL.FormatStyle.HostDisplayOption;
            static omitIfHTTPFamily: Foundation.URL.FormatStyle.HostDisplayOption
            /**
             * @paramLabel _
             * @paramLabel includeMultiLevelSubdomains
             */
            static omitSpecificSubdomains(param1: Swift.Set<Swift.String>, includeMultiLevelSubdomains: Swift.Bool): Foundation.URL.FormatStyle.HostDisplayOption;
            /**
             * @paramLabel _
             * @paramLabel includeMultiLevelSubdomains
             * @paramLabel when
             * @paramLabel matches
             */
            static omitSpecificSubdomains(param1: Swift.Set<Swift.String>, includeMultiLevelSubdomains: Swift.Bool, when: Foundation.URL.FormatStyle.Component, matches: Swift.Set<Swift.String>): Foundation.URL.FormatStyle.HostDisplayOption;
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
        }
    }
}