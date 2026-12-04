import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import LocusId from '../../../android/content/LocusId';
export default class LocusIdCompat {
    public static class: Class<LocusIdCompat>;
    public constructor(param0: string);
    public getId(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public toLocusId(): LocusId;
    public hashCode(): number;
    public static toLocusIdCompat(param0: LocusId): LocusIdCompat;
}
