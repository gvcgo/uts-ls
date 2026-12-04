export * from "./Builder"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A container for attribute keys and values.
 */
export class AttributeContainer{
    /**
     * A textual representation of the instance.
     */
    description: Swift.String
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     */
    constructor();
    /**
     * Merges the container’s attributes with those in another attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    merge(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): void;
    /**
     * Returns an attribute container by merging the container’s attributes with those in another attribute container.
     * @paramLabel _
     * @paramLabel mergePolicy
     */
    merging(param1: Foundation.AttributeContainer, mergePolicy: Foundation.AttributedString.AttributeMergePolicy): Foundation.AttributeContainer;
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     */
    constructor(param1: );
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: , including: Swift.KeyPath<Foundation.AttributeScopes>);
    /**
     * Creates a new instance by decoding from the specified decoder, with help from the provided configuration.
     * @paramLabel _
     * @paramLabel including
     */
    constructor<S>(param1: , including: S);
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
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}