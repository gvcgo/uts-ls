import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
export default class Companion {
    public static class: Class<Companion>;
    public constructor(param0: DefaultConstructorMarker);
    public getClassQualifiedName(param0: Class<any>): string;
    public isInstance(param0: Object | undefined, param1: Class<any>): boolean;
    public getClassSimpleName(param0: Class<any>): string;
}
