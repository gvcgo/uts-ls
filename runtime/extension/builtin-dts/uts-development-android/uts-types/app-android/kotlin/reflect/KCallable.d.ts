import { KVisibility } from '../../kotlin/reflect/KVisibility';
import KType from '../../kotlin/reflect/KType';
import KAnnotatedElement from '../../kotlin/reflect/KAnnotatedElement';
import List from '../../java/util/List';
import DefaultImpls from '../../kotlin/reflect/KCallable/DefaultImpls';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface KCallable<R> extends KAnnotatedElement {
    static DefaultImpls: typeof DefaultImpls;
    getParameters(): List<any>;
    isOpen(): boolean;
    callBy(param0: Map<any, any>): Object;
    getName(): string;
    call(param0: Object[]): Object;
    getTypeParameters(): List<any>;
    getVisibility(): KVisibility | undefined;
    isAbstract(): boolean;
    isSuspend(): boolean;
    getReturnType(): KType;
    isFinal(): boolean;
}
