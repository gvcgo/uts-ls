export * from "./ListType"
export * from "./Width"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class ListFormatStyle<Style, Base>{
    /**
     * The size of the list.
     */
    width: Foundation.ListFormatStyle
    /**
     * The type of the list.
     */
    listType: Foundation.ListFormatStyle
    /**
     * The locale to use when formatting items in the list.
     */
    locale: Foundation.Locale
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel memberStyle
     */
    constructor<Style, Base>(memberStyle: Style);
    /**
     * Creates a locale-aware string representation of the value.
     * @paramLabel _
     */
    format<Style, Base>(param1: Base): Swift.String;
    /**
     * Modifies the list format style to use the specified locale.
     * @paramLabel _
     */
    locale<Style, Base>(param1: Foundation.Locale): Foundation.ListFormatStyle<Style, Base>;
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash<Style, Base>(into: Swift.Hasher): void;
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<Style, Base>(to: Swift.Encoder): void;
    /**
     * The hash value of the style format.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<Style, Base>(from: Swift.Decoder);
}