import Class from '../../../../java/lang/Class';
export default class InstallSystemUpdateCallback {
    public static class: Class<InstallSystemUpdateCallback>;
    public static UPDATE_ERROR_FILE_NOT_FOUND: number;
    public static UPDATE_ERROR_UNKNOWN: number;
    public static UPDATE_ERROR_INCORRECT_OS_VERSION: number;
    public static UPDATE_ERROR_UPDATE_FILE_INVALID: number;
    public static UPDATE_ERROR_BATTERY_LOW: number;
    public constructor();
    public onInstallUpdateError(param0: number, param1: string): void;
}
