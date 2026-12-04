import NodeList from '../../kotlinx/coroutines/NodeList';
import Class from '../../java/lang/Class';
export default interface Incomplete {
    isActive(): boolean;
    getList(): NodeList | undefined;
}
