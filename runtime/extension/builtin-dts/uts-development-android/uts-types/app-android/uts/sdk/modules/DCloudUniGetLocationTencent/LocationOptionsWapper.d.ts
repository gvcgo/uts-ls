import GetLocationOptions from '../../../../uts/sdk/modules/DCloudUniGetLocationTencent/GetLocationOptions';
import Class from '../../../../java/lang/Class';
export default class LocationOptionsWapper {
    public static class: Class<LocationOptionsWapper>;
    public constructor(param0: GetLocationOptions);
    public getHostOption(): GetLocationOptions;
    public onLocationChanged(param0: com.tencent.map.geolocation.TencentLocation, param1: number, param2: string): void;
    public setHostOption(param0: GetLocationOptions): void;
    public onStatusUpdate(param0: string, param1: number, param2: string): void;
}
