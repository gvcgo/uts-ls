import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Morphology{
    /**
     * A custom pronoun behavior for use in a specific langauge.
     */
    export class CustomPronoun{
        /**
         * Creates a new instance by decoding from the given decoder.
         */
        constructor();
        /**
         * Returns a Boolean value that indicates whether the given language supports setting custom pronouns.
         * @paramLabel forLanguage
         */
        static isSupported(forLanguage: Swift.String): Swift.Bool;
        /**
         * Returns a collection of the custom pronoun keys required by this language.
         * @paramLabel forLanguage
         */
        static requiredKeys(forLanguage: Swift.String): Swift.PartialKeyPath<Foundation.Morphology.CustomPronoun>[];
        /**
         * The subject pronoun form to apply when using this custom pronoun behavior.
         */
        subjectForm: Swift.String
        /**
         * The object pronoun form to apply when using this custom pronoun behavior.
         */
        objectForm: Swift.String
        /**
         * The posessive pronoun form to apply when using this custom pronoun behavior.
         */
        possessiveForm: Swift.String
        /**
         * The posessive adjective pronoun form to apply when using this custom pronoun behavior.
         */
        possessiveAdjectiveForm: Swift.String
        /**
         * The reflexive pronoun form to apply when using this custom pronoun behavior.
         */
        reflexiveForm: Swift.String
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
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
}