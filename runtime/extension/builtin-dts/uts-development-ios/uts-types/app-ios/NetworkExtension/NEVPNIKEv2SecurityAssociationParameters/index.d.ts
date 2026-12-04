import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains parameters for an IKEv2 Security Association.
 */
export class NEVPNIKEv2SecurityAssociationParameters extends ObjectiveC.NSObject{
    /**
     * The algorithm used by the Security Association to encrypt and decrypt data.
     */
    encryptionAlgorithm: NetworkExtension.NEVPNIKEv2EncryptionAlgorithm
    /**
     * The algorithm used by the Security Association to verify the integrity of data.
     */
    integrityAlgorithm: NetworkExtension.NEVPNIKEv2IntegrityAlgorithm
    /**
     * The Diffie Hellman group used by the Security Association.
     */
    diffieHellmanGroup: NetworkExtension.NEVPNIKEv2DiffieHellmanGroup
    /**
     * The duration of the lifetime of the Security Association, in minutes.
     */
    lifetimeMinutes: Swift.Int32
    constructor();
}