import * as Swift from 'Swift';
import * as MatterSupport from 'MatterSupport';
import * as Foundation from 'Foundation';

export namespace MatterAddDeviceExtensionRequestHandler{
    export class DeviceCredential{
        certificationDeclaration: Foundation.Data
        deviceAttestationCertificate: Foundation.Data
        productAttestationIntermediateCertificate: Foundation.Data
        /**
         * @paramLabel certificationDeclaration
         * @paramLabel deviceAttestationCertificate
         * @paramLabel productAttestationIntermediateCertificate
         */
        constructor(certificationDeclaration: Foundation.Data, deviceAttestationCertificate: Foundation.Data, productAttestationIntermediateCertificate: Foundation.Data);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}