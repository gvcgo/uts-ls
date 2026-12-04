import RemoteActionCompat from '../../../../androidx/core/app/RemoteActionCompat';
import VersionedParcel from '../../../../androidx/versionedparcelable/VersionedParcel';
import Class from '../../../../java/lang/Class';
import RemoteActionCompatParcelizer from '../../../../androidx/core/app/RemoteActionCompatParcelizer';
export default class RemoteActionCompatParcelizer extends RemoteActionCompatParcelizer {
    public static class: Class<RemoteActionCompatParcelizer>;
    public constructor();
    public static read(param0: VersionedParcel): RemoteActionCompat;
    public static write(param0: RemoteActionCompat, param1: VersionedParcel): void;
}
