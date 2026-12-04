import Class from '../../../../java/lang/Class';
export default class ControlAction {
    public static class: Class<ControlAction>;
    public static RESPONSE_CHALLENGE_PASSPHRASE: number;
    public static RESPONSE_FAIL: number;
    public static RESPONSE_OK: number;
    public static RESPONSE_CHALLENGE_ACK: number;
    public static TYPE_FLOAT: number;
    public static RESPONSE_CHALLENGE_PIN: number;
    public static TYPE_MODE: number;
    public static RESPONSE_UNKNOWN: number;
    public static TYPE_BOOLEAN: number;
    public static TYPE_ERROR: number;
    public static TYPE_COMMAND: number;
    public constructor();
    public getActionType(): number;
    public getTemplateId(): string;
    public getChallengeValue(): string;
    public static getErrorAction(): ControlAction;
    public static isValidResponse(param0: number): boolean;
}
