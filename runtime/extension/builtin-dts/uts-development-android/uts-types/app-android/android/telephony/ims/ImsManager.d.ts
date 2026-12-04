import ImsMmTelManager from '../../../android/telephony/ims/ImsMmTelManager';
import Class from '../../../java/lang/Class';
import ImsRcsManager from '../../../android/telephony/ims/ImsRcsManager';
export default class ImsManager {
    public static class: Class<ImsManager>;
    public static EXTRA_WFC_REGISTRATION_FAILURE_MESSAGE: string;
    public static EXTRA_WFC_REGISTRATION_FAILURE_TITLE: string;
    public static ACTION_WFC_IMS_REGISTRATION_ERROR: string;
    public constructor();
    public getImsRcsManager(param0: number): ImsRcsManager;
    public getImsMmTelManager(param0: number): ImsMmTelManager;
}
