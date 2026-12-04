import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export interface MTRNOCChainIssuer<MTRNOCChainIssuer> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel attestationInfo
     * @paramLabel onNOCChainGenerationComplete
     */
    onNOCChainGenerationNeeded<MTRNOCChainIssuer>(param1: Matter.CSRInfo, attestationInfo: Matter.AttestationInfo, onNOCChainGenerationComplete: (param0: [Foundation.Data, Foundation.Data, Foundation.Data, Foundation.Data, Foundation.NSNumber, Swift.AutoreleasingUnsafeMutablePointer])=> void): void;
}