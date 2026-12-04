import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import ArrayList from '../../../java/util/ArrayList';
export default class SmsManager {
    public static class: Class<SmsManager>;
    public static STATUS_ON_SIM_UNREAD: number;
    public static RESULT_ERROR_NO_SERVICE: number;
    public static STATUS_ON_SIM_READ: number;
    public static RESULT_ERROR_RADIO_OFF: number;
    public static RESULT_ERROR_GENERIC_FAILURE: number;
    public static STATUS_ON_SIM_FREE: number;
    public static STATUS_ON_SIM_SENT: number;
    public static STATUS_ON_SIM_UNSENT: number;
    public static RESULT_ERROR_NULL_PDU: number;
    public sendMultipartTextMessage(param0: string, param1: string, param2: ArrayList<any>, param3: ArrayList<any>, param4: ArrayList<any>): void;
    public divideMessage(param0: string): ArrayList<any>;
    public sendDataMessage(param0: string, param1: string, param2: number, param3: number[], param4: PendingIntent, param5: PendingIntent): void;
    public sendTextMessage(param0: string, param1: string, param2: string, param3: PendingIntent, param4: PendingIntent): void;
    public static getDefault(): SmsManager;
}
