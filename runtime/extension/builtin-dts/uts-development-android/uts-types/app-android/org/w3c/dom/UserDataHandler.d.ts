import Node from '../../../org/w3c/dom/Node';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface UserDataHandler {
    static NODE_IMPORTED: number;
    static NODE_CLONED: number;
    static NODE_DELETED: number;
    static NODE_RENAMED: number;
    static NODE_ADOPTED: number;
    handle(param0: number, param1: string, param2: Object, param3: Node, param4: Node): void;
}
