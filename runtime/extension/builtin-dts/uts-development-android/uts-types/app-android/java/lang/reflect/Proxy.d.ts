import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import ClassLoader from '../../../java/lang/ClassLoader';
import InvocationHandler from '../../../java/lang/reflect/InvocationHandler';
import Serializable from '../../../java/io/Serializable';
export default class Proxy implements Serializable {
    public static class: Class<Proxy>;
    protected h: InvocationHandler;
    protected constructor(param0: InvocationHandler);
    public static isProxyClass(param0: Class<any>): boolean;
    public static getProxyClass(param0: ClassLoader, param1: Class<any>[]): Class<any>;
    public static newProxyInstance(param0: ClassLoader, param1: Class<any>[], param2: InvocationHandler): Object;
    public static getInvocationHandler(param0: Object): InvocationHandler;
}
