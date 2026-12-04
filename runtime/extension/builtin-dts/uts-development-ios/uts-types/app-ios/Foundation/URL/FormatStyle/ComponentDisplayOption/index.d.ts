import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace URL{
    export namespace FormatStyle{
        export class ComponentDisplayOption{
            description: Swift.String
            static always: Foundation.URL.FormatStyle.ComponentDisplayOption
            static never: Foundation.URL.FormatStyle.ComponentDisplayOption
            /**
             * @paramLabel _
             * @paramLabel matches
             */
            static displayWhen(param1: Foundation.URL.FormatStyle.Component, matches: Swift.Set<Swift.String>): Foundation.URL.FormatStyle.ComponentDisplayOption;
            /**
             * @paramLabel _
             * @paramLabel matches
             */
            static omitWhen(param1: Foundation.URL.FormatStyle.Component, matches: Swift.Set<Swift.String>): Foundation.URL.FormatStyle.ComponentDisplayOption;
            static omitIfHTTPFamily: Foundation.URL.FormatStyle.ComponentDisplayOption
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