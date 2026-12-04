import Class from '../../../../../java/lang/Class';
import IkeException from '../../../../../android/net/ipsec/ike/exceptions/IkeException';
export default class IkeProtocolException extends IkeException {
    public static class: Class<IkeProtocolException>;
    public static ERROR_TYPE_TS_UNACCEPTABLE: number;
    public static ERROR_TYPE_INVALID_MESSAGE_ID: number;
    public static ERROR_TYPE_INVALID_SYNTAX: number;
    public static ERROR_TYPE_NO_PROPOSAL_CHOSEN: number;
    public static ERROR_TYPE_INVALID_MAJOR_VERSION: number;
    public static ERROR_TYPE_SINGLE_PAIR_REQUIRED: number;
    public static ERROR_TYPE_NO_ADDITIONAL_SAS: number;
    public static ERROR_TYPE_FAILED_CP_REQUIRED: number;
    public static ERROR_TYPE_INVALID_IKE_SPI: number;
    public static ERROR_TYPE_UNSUPPORTED_CRITICAL_PAYLOAD: number;
    public static ERROR_TYPE_CHILD_SA_NOT_FOUND: number;
    public static ERROR_TYPE_AUTHENTICATION_FAILED: number;
    public static ERROR_TYPE_INTERNAL_ADDRESS_FAILURE: number;
    public static ERROR_TYPE_TEMPORARY_FAILURE: number;
    public static ERROR_TYPE_INVALID_SELECTORS: number;
    public static ERROR_TYPE_INVALID_KE_PAYLOAD: number;
    public constructor();
    public getErrorType(): number;
}
