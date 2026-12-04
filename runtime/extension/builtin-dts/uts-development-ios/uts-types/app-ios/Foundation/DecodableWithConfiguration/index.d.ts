import * as Foundation from 'Foundation';
import * as Self from 'Self';
import * as Swift from 'Swift';

/**
 * A protocol for types that support decoding when supplied with an additional configuration type.
 */
export interface DecodableWithConfiguration{
    /**
     * Creates a new instance by retrieving the instance’s data from the specified decoder with help from the provided configuration.
     * @paramLabel from
     * @paramLabel configuration
     */
    constructor<DecodableWithConfiguration>(from: Swift.Decoder, configuration: Self.DecodingConfiguration);
}