import VersionedParcelable from '../../androidx/versionedparcelable/VersionedParcelable';
import Class from '../../java/lang/Class';
export default class CustomVersionedParcelable implements VersionedParcelable {
    public static class: Class<CustomVersionedParcelable>;
    public constructor();
    public onPostParceling(): void;
    public onPreParceling(param0: boolean): void;
}
