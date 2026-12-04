import * as Foundation from 'Foundation';
import * as Self from 'Self';
import * as Swift from 'Swift';

/**
 * A protocol for types that support encoding when supplied with an additional configuration type.
 */
export interface EncodableWithConfiguration{
    /**
     * Encodes the value into the specified encoder with help from the provided configuration.
     * @paramLabel to
     * @paramLabel configuration
     */
    encode<EncodableWithConfiguration>(to: Swift.Encoder, configuration: Self.EncodingConfiguration): void;
}