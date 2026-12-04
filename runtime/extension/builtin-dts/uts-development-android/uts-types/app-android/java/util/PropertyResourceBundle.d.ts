import ResourceBundle from '../../java/util/ResourceBundle';
import Enumeration from '../../java/util/Enumeration';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
import InputStream from '../../java/io/InputStream';
export default class PropertyResourceBundle extends ResourceBundle {
    public static class: Class<PropertyResourceBundle>;
    public constructor(param0: InputStream);
    public constructor(param0: Reader);
    public getKeys(): Enumeration<any>;
    protected handleKeySet(): Set<any>;
    public handleGetObject(param0: string): Object;
}
