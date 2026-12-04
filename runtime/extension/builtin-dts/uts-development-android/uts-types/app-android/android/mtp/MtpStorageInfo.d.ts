import Class from '../../java/lang/Class';
export default class MtpStorageInfo {
    public static class: Class<MtpStorageInfo>;
    public getVolumeIdentifier(): string;
    public getDescription(): string;
    public getStorageId(): number;
    public getFreeSpace(): number;
    public getMaxCapacity(): number;
}
