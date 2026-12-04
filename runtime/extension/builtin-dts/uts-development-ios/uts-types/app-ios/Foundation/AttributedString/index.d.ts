export * from "./MarkdownSourcePosition"
export * from "./MarkdownParsingOptions"
export * from "./AttributeInvalidationCondition"
export * from "./AttributeRunBoundaries"
export * from "./InterpolationOptions"
export * from "./FormattingOptions"
export * from "./LocalizationOptions"
export * from "./UnicodeScalarView"
export * from "./CharacterView"
export * from "./Runs"
export * from "./Index"
export * from "./SingleAttributeTransformer"
export * from "./AttributeMergePolicy"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A value type for a string with associated attributes for portions of its text.
 */
export class AttributedString{
    /**
     * Sets the attributed string’s attributes to those in a specified attribute container.
     * @paramLabel _
     */
    setAttributes(param1: Foundation.AttributeContainer): void;
    /**
     * Merges the attributed string’s attributes with those in a specified attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    mergeAttributes(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): void;
    /**
     * Replaces occurrences of attributes in one attribute container with those in another attribute container.
     * @paramLabel _
     * @paramLabel with
     */
    replaceAttributes(param1: Foundation.AttributeContainer, _with: Foundation.AttributeContainer): void;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K>(param1: K, param2: (param0: (Foundation.AttributedString.SingleAttributeTransformer<K>))=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2>(param1: K1, param2: K2, param3: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3>(param1: K1, param2: K2, param3: K3, param4: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3, K4>(param1: K1, param2: K2, param3: K3, param4: K4, param5: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>, Foundation.AttributedString.SingleAttributeTransformer<K4>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3, K4, K5>(param1: K1, param2: K2, param3: K3, param4: K4, param5: K5, param6: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>, Foundation.AttributedString.SingleAttributeTransformer<K4>, Foundation.AttributedString.SingleAttributeTransformer<K5>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, K>, param2: (param0: (Foundation.AttributedString.SingleAttributeTransformer<K>))=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, K1>, param2: Swift.KeyPath<Foundation.AttributeDynamicLookup, K2>, param3: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, K1>, param2: Swift.KeyPath<Foundation.AttributeDynamicLookup, K2>, param3: Swift.KeyPath<Foundation.AttributeDynamicLookup, K3>, param4: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3, K4>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, K1>, param2: Swift.KeyPath<Foundation.AttributeDynamicLookup, K2>, param3: Swift.KeyPath<Foundation.AttributeDynamicLookup, K3>, param4: Swift.KeyPath<Foundation.AttributeDynamicLookup, K4>, param5: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>, Foundation.AttributedString.SingleAttributeTransformer<K4>])=> void): Foundation.AttributedString;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    transformingAttributes<K1, K2, K3, K4, K5>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, K1>, param2: Swift.KeyPath<Foundation.AttributeDynamicLookup, K2>, param3: Swift.KeyPath<Foundation.AttributeDynamicLookup, K3>, param4: Swift.KeyPath<Foundation.AttributeDynamicLookup, K4>, param5: Swift.KeyPath<Foundation.AttributeDynamicLookup, K5>, param6: (param0: [Foundation.AttributedString.SingleAttributeTransformer<K1>, Foundation.AttributedString.SingleAttributeTransformer<K2>, Foundation.AttributedString.SingleAttributeTransformer<K3>, Foundation.AttributedString.SingleAttributeTransformer<K4>, Foundation.AttributedString.SingleAttributeTransformer<K5>])=> void): Foundation.AttributedString;
    /**
     * The attributed runs of the attributed string, as a view into the underlying string.
     */
    runs: Foundation.AttributedString.Runs
    /**
     * The characters of the attributed string, as a view into the underlying string.
     */
    characters: Foundation.AttributedString.CharacterView
    /**
     * The Unicode scalars of the attributed string, as a view into the underlying string.
     */
    unicodeScalars: Foundation.AttributedString.UnicodeScalarView
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     */
    constructor();
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel attributes
     */
    constructor(param1: Swift.String, attributes: Foundation.AttributeContainer);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel attributes
     */
    constructor(param1: Swift.Substring, attributes: Foundation.AttributeContainer);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel attributes
     */
    constructor<S>(param1: S, attributes: Foundation.AttributeContainer);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     */
    constructor(param1: Foundation.AttributedSubstring);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S, T>(param1: T, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S, T>(param1: T, including: S);
    /**
     * @paramLabel _
     */
    append<S>(param1: S): void;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    insert<S>(param1: S, at: Foundation.AttributedString.Index): void;
    /**
     * @paramLabel _
     */
    removeSubrange<R>(param1: R): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<R, S>(param1: R, _with: S): void;
    /**
     * The position of the first character in a nonempty attributed string.
     */
    startIndex: Foundation.AttributedString.Index
    /**
     * The string’s past-the-end position — the position one greater than the last valid subscript argument.
     */
    endIndex: Foundation.AttributedString.Index
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     */
    constructor(param1: Foundation.NSAttributedString);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: Foundation.NSAttributedString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: Foundation.NSAttributedString, including: S);
    /**
     * Encodes the value into the specified encoder, with help from the provided configuration.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the value into the specified encoder, with help from the provided configuration.
     * @paramLabel to
     * @paramLabel configuration
     */
    encode(to: Swift.Encoder, configuration: Foundation.AttributeScopeCodableConfiguration): void;
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel from
     * @paramLabel configuration
     */
    constructor(from: Swift.Decoder, configuration: Foundation.AttributeScopeCodableConfiguration);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     */
    constructor(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     */
    constructor(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     */
    constructor(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     */
    constructor(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.FormattingOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel defaultValue
     * @paramLabel options
     * @paramLabel table
     * @paramLabel bundle
     * @paramLabel locale
     * @paramLabel comment
     * @paramLabel including
     */
    constructor<S>(localized: Swift.StaticString, defaultValue: Swift.String.LocalizationValue, options: Foundation.AttributedString.LocalizationOptions, table: Swift.String, bundle: Foundation.Bundle, locale: Foundation.Locale, comment: Swift.StaticString, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     */
    constructor(localized: Foundation.LocalizedStringResource);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel including
     */
    constructor<S>(localized: Foundation.LocalizedStringResource, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel including
     */
    constructor<S>(localized: Foundation.LocalizedStringResource, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     */
    constructor(localized: Foundation.LocalizedStringResource, options: Foundation.AttributedString.LocalizationOptions);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel including
     */
    constructor<S>(localized: Foundation.LocalizedStringResource, options: Foundation.AttributedString.LocalizationOptions, including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel localized
     * @paramLabel options
     * @paramLabel including
     */
    constructor<S>(localized: Foundation.LocalizedStringResource, options: Foundation.AttributedString.LocalizationOptions, including: S);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(markdown: Swift.String, including: Swift.KeyPath<Foundation.AttributeScopes>, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(markdown: Swift.String, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(markdown: Swift.String, including: S, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(markdown: Foundation.Data, including: Swift.KeyPath<Foundation.AttributeScopes>, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(markdown: Foundation.Data, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel markdown
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(markdown: Foundation.Data, including: S, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel contentsOf
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(contentsOf: Foundation.URL, including: Swift.KeyPath<Foundation.AttributeScopes>, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel contentsOf
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor(contentsOf: Foundation.URL, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel contentsOf
     * @paramLabel including
     * @paramLabel options
     * @paramLabel baseURL
     */
    constructor<S>(contentsOf: Foundation.URL, including: S, options: Foundation.AttributedString.MarkdownParsingOptions, baseURL: Foundation.URL);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * Applies automatic grammar agreement inflection rules to the attributed string and returns the result.
     */
    inflected(): Foundation.AttributedString;
}