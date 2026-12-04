import KProperty from '../../../kotlin/reflect/KProperty';
import CallableReference from '../../../kotlin/jvm/internal/CallableReference';
import KCallable from '../../../kotlin/reflect/KCallable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class PropertyReference extends CallableReference implements KProperty {
    public static class: Class<PropertyReference>;
    public constructor();
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: Object);
    protected getReflected(): KProperty<any>;
    public isLateinit(): boolean;
    protected getReflected(): KCallable<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public isConst(): boolean;
    public hashCode(): number;
}
