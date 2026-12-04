import ResourceBundle from '../../java/util/ResourceBundle';
import Enumeration from '../../java/util/Enumeration';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ListResourceBundle extends ResourceBundle {
    public static class: Class<ListResourceBundle>;
    public constructor();
    protected getContents(): Object[][];
    public getKeys(): Enumeration<any>;
    protected handleKeySet(): Set<any>;
    public handleGetObject(param0: string): Object;
}
