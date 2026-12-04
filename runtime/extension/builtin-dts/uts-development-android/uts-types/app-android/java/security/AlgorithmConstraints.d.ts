import Key from '../../java/security/Key';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
export default interface AlgorithmConstraints {
    permits(param0: Set<any>, param1: Key): boolean;
    permits(param0: Set<any>, param1: string, param2: Key, param3: AlgorithmParameters): boolean;
    permits(param0: Set<any>, param1: string, param2: AlgorithmParameters): boolean;
}
