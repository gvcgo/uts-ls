import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class WXResponse {
    public static class: Class<WXResponse>;
    public data: string;
    public toastMsg: string;
    public errorCode: string;
    public statusCode: string;
    public extendParams: Map<any, any>;
    public originalData: number[];
    public errorMsg: string;
    public constructor();
}
