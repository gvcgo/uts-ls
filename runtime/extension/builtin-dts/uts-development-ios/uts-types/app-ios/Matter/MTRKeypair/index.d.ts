import * as Foundation from 'Foundation';
import * as Matter from 'Matter';
import * as Swift from 'Swift';

export interface MTRKeypair<MTRKeypair> extends NSObjectProtocol{
    publicKey<MTRKeypair>(): Swift.Unmanaged<Security.SecKey>;
    /**
     * @paramLabel _
     */
    signMessageECDSA_RAW<MTRKeypair>(param1: Foundation.Data): Foundation.Data;
    /**
     * @paramLabel _
     */
    signMessageECDSA_DER<MTRKeypair>(param1: Foundation.Data): Foundation.Data;
}