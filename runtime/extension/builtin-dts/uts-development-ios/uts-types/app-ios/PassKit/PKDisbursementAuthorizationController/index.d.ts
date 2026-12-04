import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

export class PKDisbursementAuthorizationController extends ObjectiveC.NSObject{
    /**
     * @paramLabel disbursementRequest
     * @paramLabel delegate
     */
    constructor(disbursementRequest: PassKit.PKDisbursementRequest, delegate: PassKit.PKDisbursementAuthorizationControllerDelegate);
    delegate: PassKit.PKDisbursementAuthorizationControllerDelegate
    /**
     * @paramLabel completion
     */
    authorizeDisbursement(completion: (param0: [Swift.Bool, Error])=> void): void;
    authorizeDisbursement(): Swift.Bool;
    static supportsDisbursements(): Swift.Bool;
    constructor();
}