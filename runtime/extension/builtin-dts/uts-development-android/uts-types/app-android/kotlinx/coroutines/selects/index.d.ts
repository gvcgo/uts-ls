import SelectInstance from './SelectInstance';
export { SelectInstance };
import UnbiasedSelectBuilderImpl from './UnbiasedSelectBuilderImpl';
export { UnbiasedSelectBuilderImpl };
export var RESUMED: java.lang.Object
export var ALREADY_SELECTED: java.lang.Object
export var UNDECIDED: java.lang.Object
export var selectOpSequenceNumber: kotlinx.coroutines.selects.SeqNumber
export var NOT_SELECTED: java.lang.Object
export function getALREADY_SELECTED(): Object;
export function onTimeout-8Mi8wO0<R>(param0: SelectBuilder<any>, param1: number, param2: Function1<any>): void;
export function select<R>(param0: Function1<any>, param1: Continuation<any>): Object;
export function getNOT_SELECTED(): Object;
import SelectClause0 from './SelectClause0';
export { SelectClause0 };
import SelectClause1 from './SelectClause1';
export { SelectClause1 };
import SelectClause2 from './SelectClause2';
export { SelectClause2 };
import SelectBuilderImpl from './SelectBuilderImpl';
export { SelectBuilderImpl };
import SeqNumber from './SeqNumber';
export { SeqNumber };
import SelectBuilder from './SelectBuilder';
export { SelectBuilder };
export function whileSelect(param0: Function1<any>, param1: Continuation<any>): Object;
export function selectUnbiased<R>(param0: Function1<any>, param1: Continuation<any>): Object;
