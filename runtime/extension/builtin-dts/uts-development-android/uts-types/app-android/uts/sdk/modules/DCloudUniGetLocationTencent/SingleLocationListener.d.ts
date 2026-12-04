import LocationOptionsWapper from '../../../../uts/sdk/modules/DCloudUniGetLocationTencent/LocationOptionsWapper';
import Class from '../../../../java/lang/Class';
export default class SingleLocationListener implements com.tencent.map.geolocation.TencentLocationListener {
    public static class: Class<SingleLocationListener>;
    public constructor(param0: LocationOptionsWapper);
    public setHostOptionWraper(param0: LocationOptionsWapper): void;
    public getHostOptionWraper(): LocationOptionsWapper;
    public onLocationChanged(param0: com.tencent.map.geolocation.TencentLocation, param1: number, param2: string): void;
    public onStatusUpdate(param0: string, param1: number, param2: string): void;
}
