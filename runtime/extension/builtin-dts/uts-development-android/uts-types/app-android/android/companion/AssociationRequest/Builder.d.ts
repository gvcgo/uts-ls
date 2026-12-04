import DeviceFilter from '../../../android/companion/DeviceFilter';
import Class from '../../../java/lang/Class';
import AssociationRequest from '../../../android/companion/AssociationRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addDeviceFilter(param0: DeviceFilter<any>): Builder;
    public build(): AssociationRequest;
    public setSingleDevice(param0: boolean): Builder;
    public setDeviceProfile(param0: string): Builder;
}
