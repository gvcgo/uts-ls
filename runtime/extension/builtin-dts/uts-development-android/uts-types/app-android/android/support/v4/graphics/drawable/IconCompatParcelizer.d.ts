import VersionedParcel from '../../../../../androidx/versionedparcelable/VersionedParcel';
import IconCompatParcelizer from '../../../../../androidx/core/graphics/drawable/IconCompatParcelizer';
import IconCompat from '../../../../../androidx/core/graphics/drawable/IconCompat';
import Class from '../../../../../java/lang/Class';
export default class IconCompatParcelizer extends IconCompatParcelizer {
    public static class: Class<IconCompatParcelizer>;
    public constructor();
    public static read(param0: VersionedParcel): IconCompat;
    public static write(param0: IconCompat, param1: VersionedParcel): void;
}
