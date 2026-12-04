import * as PassKit from 'PassKit';

export interface PKDisbursementAuthorizationControllerDelegate<PKDisbursementAuthorizationControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didAuthorizeWith
     */
    disbursementAuthorizationController<PKDisbursementAuthorizationControllerDelegate>(param1: PassKit.PKDisbursementAuthorizationController, didAuthorizeWith: PassKit.PKDisbursementVoucher): void;
    /**
     * @paramLabel _
     */
    disbursementAuthorizationControllerDidFinish<PKDisbursementAuthorizationControllerDelegate>(param1: PassKit.PKDisbursementAuthorizationController): void;
}