import ReturnsNotNull from '../../kotlin/contracts/ReturnsNotNull';
import DefaultImpls from '../../kotlin/contracts/ContractBuilder/DefaultImpls';
import CallsInPlace from '../../kotlin/contracts/CallsInPlace';
import Function from '../../kotlin/Function';
import Returns from '../../kotlin/contracts/Returns';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import { InvocationKind } from '../../kotlin/contracts/InvocationKind';
export default interface ContractBuilder {
    static DefaultImpls: typeof DefaultImpls;
    returns(param0: Object | undefined): Returns;
    callsInPlace<R>(param0: Function<any>, param1: InvocationKind): CallsInPlace;
    returns(): Returns;
    returnsNotNull(): ReturnsNotNull;
}
