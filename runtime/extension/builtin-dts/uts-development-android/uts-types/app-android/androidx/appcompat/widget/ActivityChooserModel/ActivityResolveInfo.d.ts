import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparable from '../../../../java/lang/Comparable';
import ResolveInfo from '../../../../android/content/pm/ResolveInfo';
export default class ActivityResolveInfo implements Comparable {
    public static class: Class<ActivityResolveInfo>;
    public resolveInfo: ResolveInfo;
    public weight: number;
    public constructor(param0: ResolveInfo);
    public toString(): string;
    public equals(param0: Object): boolean;
    public compareTo(param0: ActivityResolveInfo): number;
    public compareTo(param0: Object): number;
    public hashCode(): number;
}
