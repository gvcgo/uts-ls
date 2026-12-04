import * as Foundation from 'Foundation';
import * as Self from 'Self';

export interface ParseStrategy<ParseStrategy> extends Hashable, Equatable, Encodable, Decodable{
    /**
     * @paramLabel _
     */
    parse<ParseStrategy>(param1: Self.ParseInput): Self.ParseOutput;
    /**
     * @paramLabel format
     * @paramLabel timeZone
     * @paramLabel locale
     */
}

export namespace ParseStrategy{
    export var dateTime: Foundation.Date.FormatStyle
    export var url: Foundation.URL.ParseStrategy
    export var iso8601: Foundation.Date.ISO8601FormatStyle
    export function fixed<ParseStrategy = Foundation.Date.ParseStrategy>(format: Foundation.Date.FormatString, timeZone: Foundation.TimeZone, locale: Foundation.Locale): ParseStrategy;
    export var name: Foundation.PersonNameComponents.ParseStrategy
}