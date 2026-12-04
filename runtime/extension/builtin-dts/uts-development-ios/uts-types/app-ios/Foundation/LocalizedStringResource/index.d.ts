export * from "./BundleDescription"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A reference to a localizable string, accessible from another process.
 */
export class LocalizedStringResource{
    /**
     * The key to use to look up a localized string.
     */
    key: Swift.String
    /**
     * The resource’s default value.
     */
    defaultValue: Swift.String.LocalizationValue
    /**
     * The name of the table containing the key-value pairs.
     */
    table: Swift.String
    /**
     * The locale to use to look up the localized string from the string resource.
     */
    locale: Foundation.Locale
    /**
     * The bundle containing the table’s strings file.
     */
    bundle: Foundation.LocalizedStringResource.BundleDescription
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel table
     * @paramLabel locale
     * @paramLabel bundle
     * @paramLabel comment
     */
    constructor(param1: Swift.String.LocalizationValue, table: Swift.String, locale: Foundation.Locale, bundle: Foundation.LocalizedStringResource.BundleDescription, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel defaultValue
     * @paramLabel table
     * @paramLabel locale
     * @paramLabel bundle
     * @paramLabel comment
     */
    constructor(param1: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, table: Swift.String, locale: Foundation.Locale, bundle: Foundation.LocalizedStringResource.BundleDescription, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel stringInterpolation
     */
    constructor(stringInterpolation: Swift.String.LocalizationValue.StringInterpolation);
    /**
     * A resource that helps provide a description of the instance.
     */
    localizedStringResource: Foundation.LocalizedStringResource
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}