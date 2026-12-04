import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
export default class Info {
    public static class: Class<Info>;
    public constructor();
    public isTransitionalDifferent(): boolean;
    public hasErrors(): boolean;
    public getErrors(): Set<any>;
}
