import InetAddress from '../../../java/net/InetAddress';
import Parcelable from '../../../android/os/Parcelable';
import Map from '../../../java/util/Map';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class NsdServiceInfo implements Parcelable {
    public static class: Class<NsdServiceInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public setHost(param0: InetAddress): void;
    public getAttributes(): Map<any, any>;
    public toString(): string;
    public setPort(param0: number): void;
    public getPort(): number;
    public setAttribute(param0: string, param1: string): void;
    public setServiceName(param0: string): void;
    public setServiceType(param0: string): void;
    public getServiceName(): string;
    public getHost(): InetAddress;
    public describeContents(): number;
    public removeAttribute(param0: string): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getServiceType(): string;
}
