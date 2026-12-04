export * from "./ParseStrategy"
export * from "./AttributedStyle"
export * from "./FormatStyle"

import * as S from 'S';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The separate parts of a person's name, allowing locale-aware formatting. 
 */
export class PersonNameComponents{
    /**
     * Creates a person name components object from a given string.
     */
    constructor();
    /**
     * Creates a person name components object from a given string.
     * @paramLabel namePrefix
     * @paramLabel givenName
     * @paramLabel middleName
     * @paramLabel familyName
     * @paramLabel nameSuffix
     * @paramLabel nickname
     * @paramLabel phoneticRepresentation
     */
    constructor(namePrefix: Swift.String, givenName: Swift.String, middleName: Swift.String, familyName: Swift.String, nameSuffix: Swift.String, nickname: Swift.String, phoneticRepresentation: Foundation.PersonNameComponents);
    /**
     * The portion of a name’s full form of address that precedes the name itself.
     */
    namePrefix: Swift.String
    /**
     * Name bestowed upon an individual to differentiate them from other members of a group that share a family name.
     */
    givenName: Swift.String
    /**
     * Secondary name bestowed upon an individual to differentiate them from others that have the same given name.
     */
    middleName: Swift.String
    /**
     * Name bestowed upon an individual to denote membership in a group or family.
     */
    familyName: Swift.String
    /**
     * The portion of a name’s full form of address that follows the name itself.
     */
    nameSuffix: Swift.String
    /**
     * Name substituted for the purposes of familiarity.
     */
    nickname: Swift.String
    /**
     * The phonetic representation name components of the receiver. 
     */
    phoneticRepresentation: Foundation.PersonNameComponents
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the date interval.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the structure.
     */
    description: Swift.String
    /**
     * A textual description of the structure suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the date interval.
     */
    customMirror: Swift.Mirror
    /**
     * Creates a person name components object from a given string.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Generates a locale-aware string representation of an instance of person name components using the default format style.
     * @paramLabel _
     */
    formatted<S>(param1: S): S.FormatOutput;
    /**
     * Generates a locale-aware string representation of an instance of person name components using the default format style.
     */
    formatted(): Swift.String;
    /**
     * Creates a person name components object from a given string.
     * @paramLabel _
     * @paramLabel strategy
     */
    constructor<S>(param1: S.ParseInput, strategy: S);
    /**
     * Creates a person name components object from a given string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
}